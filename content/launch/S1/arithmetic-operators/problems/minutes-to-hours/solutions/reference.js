const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const h = Math.trunc(t / 60);   // JavaScript / gives a decimal, so cut it
const m = t % 60;
console.log(h + " " + m);
