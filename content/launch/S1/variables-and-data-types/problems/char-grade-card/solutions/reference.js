const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const name = data[0];
const grade = data[1];
const line = name + " got grade " + grade;
console.log(line);
