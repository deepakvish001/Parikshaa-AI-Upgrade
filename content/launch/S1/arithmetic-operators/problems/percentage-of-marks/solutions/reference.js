const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const o = Number(data[0]);
const t = Number(data[1]);
const p = Math.floor((o * 100) / t);     // JS "/" keeps the fraction, so cut it
console.log(p);
