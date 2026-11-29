const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]), b = Number(data[1]), c = Number(data[2]);
let m = (a > b) ? a : b;
m = (m > c) ? m : c;
console.log(m);
