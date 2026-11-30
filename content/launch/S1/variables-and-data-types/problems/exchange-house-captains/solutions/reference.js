const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let red = data[0];
let blue = data[1];
const temp = red;
red = blue;
blue = temp;
console.log("Red: " + red);
console.log("Blue: " + blue);
