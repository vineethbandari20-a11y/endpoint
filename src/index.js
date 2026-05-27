const express = require("express");
const path = require("path");
const uploadRoute = require("./uploadRoute");

const app = express();
const PORT = 3000;

app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

app.use("/api", uploadRoute);
app.get("/", (req, res) => {
  res.send("Image Upload Server is running! POST to /api/upload");
});
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});