
// Import the QR scanner library dynamically
const script = document.createElement("script");
script.src = "https://unpkg.com/html5-qrcode";
document.head.appendChild(script);

script.onload = () => {
    console.log("QR Scanner Library Loaded");
};

function startScanner() {
    const qrReader = new Html5Qrcode("qr-reader");

    qrReader.start(
        { facingMode: "environment" },   // BACK camera on mobile
        {
            fps: 10,
            qrbox: 250
        },
        qrCodeMessage => {
            document.getElementById("result").innerText =
                "Scanned Code: " + qrCodeMessage;

            qrReader.stop();

            // *** RECYCLING LOGIC ***
            if (qrCodeMessage === "123") {
                alert("Plastic detected! You earned 10 points!");
            } else if (qrCodeMessage === "456") {
                alert("Paper detected! You earned 10 points!");
            } else {
                alert("Unknown product. Please scan again.");
            }
        },
        errorMessage => {
            console.log("Scanning…", errorMessage);
        }
    ).catch(err => {
        console.error("Camera start failed", err);
    });
}






