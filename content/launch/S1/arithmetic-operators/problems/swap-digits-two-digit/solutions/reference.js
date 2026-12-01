const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const tens = Math.floor(n / 10);   // JS "/" keeps the fraction, so cut it with Math.floor
const ones = n % 10;
console.log(ones * 10 + tens);
