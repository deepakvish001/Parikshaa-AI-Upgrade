const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const p = Number(data[0]);
const q = Number(data[1]);
const d = Number(data[2]);
const total = p * q;
const discount = Math.floor(total * d / 100);   // JS "/" keeps the fraction, so cut it with Math.floor
console.log(total - discount);
