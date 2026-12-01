const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const name = data[0];
console.log("Dear " + name + ",");
console.log("");
console.log("Your result is ready.");
console.log("");
console.log("Principal");
