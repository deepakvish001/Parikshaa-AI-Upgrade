const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const roll = Number(data[0]);
const name = data[1];
const marks = Number(data[2]);
console.log("| Roll | Name | Marks |");
console.log("| " + roll + " | " + name + " | " + marks + " |");
