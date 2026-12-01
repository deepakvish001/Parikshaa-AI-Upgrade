const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);
const b = Number(data[1]);
const total = a + b;   // at most 4 * 10^9: a Number holds it exactly
console.log("Total: " + total);
