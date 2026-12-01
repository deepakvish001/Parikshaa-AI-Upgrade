const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const k = Number(data[1]);
const boxes = Math.floor((n + k - 1) / k);     // JS "/" keeps the fraction, so cut it
console.log(boxes);
