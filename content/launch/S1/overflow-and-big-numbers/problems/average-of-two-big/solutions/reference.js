const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);
const b = Number(data[1]);
const s = a + b;              // at most 4 * 10^9: a Number holds it exactly
const avg = Math.floor(s / 2);
console.log(String(avg));
