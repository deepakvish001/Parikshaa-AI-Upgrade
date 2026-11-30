const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const g = Number(data[0]);   // at most 10^12, so a Number holds it exactly
const b = Number(data[1]);
const loose = g % b;
const bags = (g - loose) / b;   // an exact division, so no rounding can creep in
console.log(bags + " " + loose);
