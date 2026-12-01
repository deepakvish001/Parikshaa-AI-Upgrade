const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const [n, k, s, e] = data.slice(0, 4).map(Number);
const zs = Math.floor((s - 1) / k) + 1;
const ze = Math.floor((e - 1) / k) + 1;
const crossed = Math.abs(zs - ze);
const fare = s === e ? 0 : 10 + 15 * crossed;   // at most about 1.5 x 10^10: a Number holds it exactly
console.log(String(fare));
