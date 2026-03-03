const jwt = require("jsonwebtoken");

const genrateToken = (userId) => {
  console.log("JWT_SECRET inside token file:", process.env.JWT_SECRET);
  return jwt.sign(
    { userId },
    "mySuperSecretKey123",   // 🔥 hardcoded temporarily
    { expiresIn: "1d" }
  );
};

module.exports = genrateToken;