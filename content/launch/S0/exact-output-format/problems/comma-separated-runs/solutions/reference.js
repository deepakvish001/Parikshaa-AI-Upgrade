const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const r1 = Number(data[0]);
const r2 = Number(data[1]);
const r3 = Number(data[2]);
const r4 = Number(data[3]);
console.log(r1 + ", " + r2 + ", " + r3 + ", " + r4);
