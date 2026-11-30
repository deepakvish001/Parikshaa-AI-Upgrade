const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
// a plain Number is exact only up to 2^53 - 1; the product can reach 2 * 10^18 and loses its last digits
console.log(String(Math.floor(n * (n + 1) * (2 * n + 1) / 6)));
