const lines = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
const name = lines[0];
const age = Number(lines[1]);
console.log(name + " will be " + (age + 1) + " next year.");
