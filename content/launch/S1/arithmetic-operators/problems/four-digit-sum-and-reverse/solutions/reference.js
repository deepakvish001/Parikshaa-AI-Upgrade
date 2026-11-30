const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
// JS "/" keeps the fraction, so cut it with Math.floor before taking % 10
const d1 = Math.floor(n / 1000);
const d2 = Math.floor(n / 100) % 10;
const d3 = Math.floor(n / 10) % 10;
const d4 = n % 10;
console.log((d1 + d2 + d3 + d4) + " " + (d4 * 1000 + d3 * 100 + d2 * 10 + d1));
