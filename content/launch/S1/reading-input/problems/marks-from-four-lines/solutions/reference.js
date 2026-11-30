const lines = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
const name = lines[0];             // line 1: the whole name
const m1 = Number(lines[1]);       // lines 2 to 4: text, turned into numbers
const m2 = Number(lines[2]);
const m3 = Number(lines[3]);
console.log(name + ": total " + (m1 + m2 + m3));
