document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();
  document.getElementById("successMessage").innerText =
    "Thank you! Your enquiry has been submitted successfully.";
  this.reset();
});