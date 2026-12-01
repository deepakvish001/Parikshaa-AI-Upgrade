const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const r = Number(data[0]);
const paise = r * 100;   // at most 10^14, below 2^53 - 1: a Number holds it exactly
console.log(String(paise));
