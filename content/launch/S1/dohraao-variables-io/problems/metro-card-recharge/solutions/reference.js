const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const b = Number(data[0]);
const k = Number(data[1]);
const r = Number(data[2]);
const total = b + k * r;     // at most 2 * 10^12, far below 2^53, so Number is exact
console.log(String(total));
