let generatedOTP = null;

function sendOTP() {
    const email = document.getElementById("email").value.trim();
    const msg = document.getElementById("msg");

    if (email === "") {
        msg.innerText = "Please enter email";
        msg.style.color = "red";
        return;
    }

    // Generate 6-digit OTP
    generatedOTP = Math.floor(100000 + Math.random() * 900000);

    // Store OTP (demo purpose)
    localStorage.setItem("otp", generatedOTP);

    console.log("OTP (demo):", generatedOTP); // interviewer-friendly

    msg.innerText = "OTP sent (check console)";
    msg.style.color = "green";

    document.getElementById("otpSection").style.display = "block";
}

function verifyOTP() {
    const enteredOTP = document.getElementById("otpInput").value.trim();
    const storedOTP = localStorage.getItem("otp");
    const msg = document.getElementById("msg");

    if (enteredOTP === storedOTP) {
        localStorage.setItem("loggedIn", "true");
        localStorage.removeItem("otp");
        window.location.href = "index.html";
    } else {
        msg.innerText = "Invalid OTP";
        msg.style.color = "red";
    }
}
