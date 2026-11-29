const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const o = Number(data[0]);
const t = Number(data[1]);
const pct = (o * 100) / t;     // JS numbers are already decimals
console.log(pct.toFixed(2));
