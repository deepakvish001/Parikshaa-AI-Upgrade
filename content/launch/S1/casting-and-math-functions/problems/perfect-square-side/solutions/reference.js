const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);
const side = Math.round(Math.sqrt(a));     // a is at most 10^12, far below 2^53, so Number is exact
console.log(side);
