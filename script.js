// Registration Form (अगर form-area मौजूद हो)
const formArea = document.getElementById("form-area");

if (formArea) {
    formArea.innerHTML = `
        <form id="registrationForm">
            <input type="text" name="name"
            placeholder="बुजुर्ग का पूरा नाम" required>

            <input type="text" name="guardian"
            placeholder="पिता / पति का नाम" required>

            <input type="number" name="age"
            placeholder="उम्र (66 से 71 वर्ष)"
            min="66" max="71" required>

            <select name="village" required>
                <option value="">अपना गाँव चुनें</option>
                <option value="दीघरुवा">दीघरुवा</option>
                <option value="रुसिया">रुसिया</option>
                <option value="खानपुर">खानपुर</option>
            </select>

            <input type="tel" name="mobile"
            placeholder="मोबाइल नंबर"
            pattern="[0-9]{10}" required>

            <input type="tel" name="familyMobile"
            placeholder="परिवार का मोबाइल (वैकल्पिक)"
            pattern="[0-9]{10}">

            <textarea name="address"
            placeholder="पूरा पता" required></textarea>

            <button type="submit">रजिस्ट्रेशन करें</button>
        </form>
    `;

    document.getElementById("registrationForm")
    .addEventListener("submit", function(event) {
        event.preventDefault();
        alert("फॉर्म का डिजाइन तैयार है। ऑनलाइन रजिस्ट्रेशन जल्द शुरू होगा।");
    });
}

// Photo Viewer
const photoViewer = document.getElementById("photoViewer");
const viewerImage = document.getElementById("viewerImage");

if (photoViewer && viewerImage) {
    const allPhotos = document.querySelectorAll(".previous-year img");

    allPhotos.forEach(function(photo) {
        photo.style.cursor = "pointer";

        photo.addEventListener("click", function() {
            viewerImage.src = photo.src;
            photoViewer.style.display = "flex";
        });
    });

    photoViewer.addEventListener("click", function() {
        photoViewer.style.display = "none";
        viewerImage.src = "";
    });
}
