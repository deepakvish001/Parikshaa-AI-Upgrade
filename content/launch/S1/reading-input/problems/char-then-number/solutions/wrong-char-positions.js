const line = require("fs").readFileSync(0, "utf8");
const section = line[0];
const roll = line[2];   // only the character at position 2: the first digit of the roll number
console.log("Section " + section + ", roll " + roll);
