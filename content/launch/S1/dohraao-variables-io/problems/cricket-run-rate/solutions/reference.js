const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const r = Number(data[0]);
const bl = Number(data[1]);
const overs = Math.floor(bl / 6);
const extra = bl % 6;
const rate = (r * 6) / bl;
console.log(overs + "." + extra);
console.log(rate.toFixed(2));
