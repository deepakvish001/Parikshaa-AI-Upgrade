const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const W = Number(data[0]);
const H = Number(data[1]);
const s = Number(data[2]);
const cols = Math.floor((W + s - 1) / s);
const rows = Math.floor((H + s - 1) / s);
console.log(String(cols * rows));     // at most 10^12, well below 2^53, so Number is exact
