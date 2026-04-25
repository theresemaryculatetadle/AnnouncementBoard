function postAnnouncement() {
    // get input value
    let message = document.getElementById("messageInput").value;

    // display it in outputBox
    document.getElementById("outputBox").innerText = message;
}