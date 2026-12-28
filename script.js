
// Get the contact form
const form = document.getElementById("contactForm");

// Form submission event
form.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get input values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const successMessage = document.getElementById("successMessage");

    // Clear previous message
    successMessage.textContent = "";

    // Check empty fields
    if (name === "" || email === "" ||
        subject === "" || message === "") {

        alert("Please fill in all the fields.");
        return;
    }

    // Validate email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    // Display success message
    successMessage.textContent =
        "Thank you, " + name +
        "! Your inquiry has been validated successfully.";

    // Clear form fields
    form.reset();

});
