const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const s = Number(data[0]);
const b = Number(data[1]);
const buses = Math.floor((s + b - 1) / b);   // JS "/" keeps the fraction, so cut it
console.log(buses);
