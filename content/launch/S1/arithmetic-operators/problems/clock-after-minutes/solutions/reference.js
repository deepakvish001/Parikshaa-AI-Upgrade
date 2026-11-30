const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const h = Number(data[0]);
const m = Number(data[1]);
const k = Number(data[2]);
const total = h * 60 + m + k;
const nh = Math.floor(total / 60) % 24;   // JS "/" keeps the fraction, so cut it with Math.floor
const nm = total % 60;
console.log(nh + " " + nm);
