const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const section = data[0];
const roll = Number(data[1]);
console.log("Section " + section + ", roll " + roll);
