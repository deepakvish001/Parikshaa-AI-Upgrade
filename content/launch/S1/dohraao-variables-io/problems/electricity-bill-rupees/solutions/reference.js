const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const p = Number(data[0]);   // at most 10^12, and the total paise stay below 2^53 - 1
const c = Number(data[1]);
const q = Number(data[2]);
const t = (c - p) * q;
const paise = t % 100;
const rupees = (t - paise) / 100;   // an exact division
console.log(rupees + "." + String(paise).padStart(2, "0"));
