const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const hh = Number(data[0]);
const mm = Number(data[1]);
const d = Number(data[2]);
const x = hh * 60 + mm + d;
const y = ((x % 1440) + 1440) % 1440;   // JavaScript's % keeps the sign of x, like C and Java
const nh = Math.floor(y / 60);
const nm = y % 60;
console.log(String(nh).padStart(2, "0") + ":" + String(nm).padStart(2, "0"));
