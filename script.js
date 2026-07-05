// Login Success
function loginSuccess() {
    alert("Login Successful!");
}

// Course Enroll
function enrollCourse(course) {
    alert("You have enrolled in " + course + " successfully!");
}

// Assignment Submit
function submitAssignment() {
    alert("Assignment Submitted Successfully!");
}

// Contact Form
function contactMessage() {
    alert("Your message has been sent successfully!");
}
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {
    link.addEventListener("click", function () {
        navLinks.forEach(item => item.classList.remove("active"));
        this.classList.add("active");
    });
});
function startLearning() {
    window.location.href = "learn.html";
}
