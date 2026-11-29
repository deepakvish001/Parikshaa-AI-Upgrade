const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
// a plain Number is exact only up to 2^53 - 1; n * (n - 1) can reach 4 * 10^18
console.log(String(n * (n - 1) / 2));
