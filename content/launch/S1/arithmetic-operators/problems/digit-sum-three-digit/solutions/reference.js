const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const hundreds = Math.floor(n / 100);           // JS "/" keeps the fraction, so cut it
const tens = Math.floor(n / 10) % 10;
const ones = n % 10;
console.log(hundreds + tens + ones);
