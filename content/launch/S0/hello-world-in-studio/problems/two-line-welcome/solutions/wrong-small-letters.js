const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const name = data[0];
console.log("welcome to parikshaa studio");   // typed the fixed line in small letters
console.log("Happy coding, " + name + "!");
