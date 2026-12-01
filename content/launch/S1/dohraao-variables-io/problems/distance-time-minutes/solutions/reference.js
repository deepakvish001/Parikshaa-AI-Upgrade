const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const d = Number(data[0]);
const s = Number(data[1]);
const mins = Math.floor((d * 60 * 2 + s) / (2 * s));   // at most about 1.2e8, so a Number is exact
console.log(String(mins));
