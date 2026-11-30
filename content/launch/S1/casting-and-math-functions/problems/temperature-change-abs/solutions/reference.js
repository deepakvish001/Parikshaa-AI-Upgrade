const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const m = Number(data[0]);
const e = Number(data[1]);
const change = Math.abs(e - m);
const low = Math.min(m, e);
console.log(change + " " + low);
