const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const ones = n % 10;
const tens = Math.floor(n / 10) % 10;           // JS "/" keeps the fraction, so cut it
const hundreds = Math.floor(n / 100);
const rev = ones * 100 + tens * 10 + hundreds;
console.log(rev);
