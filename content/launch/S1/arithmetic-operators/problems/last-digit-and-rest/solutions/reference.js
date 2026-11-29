const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const d = n % 10;
const r = Math.trunc(n / 10);   // JavaScript / gives a decimal, so cut it
console.log(d + " " + r);
