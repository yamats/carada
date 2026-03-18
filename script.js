const form = document.getElementById("registrationForm");

const nameRegex = /^[A-Za-z]+$/;
const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

// AUTO FORMAT NAME
["firstName", "middleName", "lastName"].forEach(id => {
    document.getElementById(id).addEventListener("input", function () {
        this.value = this.value
            .toLowerCase()
            .replace(/\b\w/g, c => c.toUpperCase());
    });
});

// PASSWORD STRENGTH
const password = document.getElementById("password");
const meter = document.getElementById("strengthMeter");
const text = document.getElementById("strengthText");

password.addEventListener("input", () => {
    const val = password.value;
    let strength = 0;

    if (val.length >= 8) strength++;
    if (/[A-Z]/.test(val)) strength++;
    if (/\d/.test(val)) strength++;
    if (/[@$!%*?&]/.test(val)) strength++;

    meter.innerHTML = ''; // clear previous
    let bar = document.createElement("div");

    if (strength <= 2) {
        bar.classList.add("weak");
        text.textContent = "Weak Password";
    } else if (strength === 3) {
        bar.classList.add("medium");
        text.textContent = "Medium Password";
    } else {
        bar.classList.add("strong");
        text.textContent = "Strong Password";
    }

    meter.appendChild(bar);
});

// SUBMIT
form.addEventListener("submit", function(e) {
    e.preventDefault();

    let isValid = true;

    const firstName = document.getElementById("firstName");
    const middleName = document.getElementById("middleName");
    const lastName = document.getElementById("lastName");
    const course = document.getElementById("course");
    const gender = document.getElementsByName("gender");
    const terms = document.getElementById("terms");

    document.querySelectorAll(".error").forEach(e => e.textContent = "");
    document.querySelectorAll("input, select").forEach(i => i.classList.remove("error-border"));

    if (!nameRegex.test(firstName.value)) {
        showError(firstName, "Only letters allowed");
        isValid = false;
    }

    if (middleName.value && !nameRegex.test(middleName.value)) {
        showError(middleName, "Only letters allowed");
        isValid = false;
    }

    if (!nameRegex.test(lastName.value)) {
        showError(lastName, "Only letters allowed");
        isValid = false;
    }

    if (course.value === "") {
        showError(course, "Select a course");
        isValid = false;
    }

    if (!passwordRegex.test(password.value)) {
        showError(password, "Weak password");
        isValid = false;
    }

    let selected = false;
    gender.forEach(g => { if (g.checked) selected = true; });

    if (!selected) {
        showError(gender[0], "Select gender");
        isValid = false;
    }

    if (!terms.checked) {
        showError(terms, "Accept terms");
        isValid = false;
    }

    if (isValid) {
        alert("Registration Successful!");
        form.reset();
        meter.innerHTML = '';
        text.textContent = '';
    }
});

function showError(input, message) {
    const group = input.closest(".form-group");
    group.querySelector(".error").textContent = message;
    input.classList.add("error-border");
}