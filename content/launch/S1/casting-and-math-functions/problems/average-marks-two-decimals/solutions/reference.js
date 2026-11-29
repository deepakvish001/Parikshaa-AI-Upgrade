const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);
const b = Number(data[1]);
const c = Number(data[2]);
const total = a + b + c;
const avg = total / 3;              // JS "/" already keeps the fraction
console.log(avg.toFixed(2));        // exactly 2 decimals
