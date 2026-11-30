const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);
const b = Number(data[1]);
const r = ((a % b) + b) % b;     // JS % keeps the sign of a, like C++
const q = (a - r) / b;           // exact: a - r is a multiple of b
console.log(String(q));
