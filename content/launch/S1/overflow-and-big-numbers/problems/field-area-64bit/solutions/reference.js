const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const length = Number(data[0]);
const width = Number(data[1]);
const area = length * width;   // at most 10^12, far below 2^53 - 1: a Number holds it exactly
console.log(String(area));
