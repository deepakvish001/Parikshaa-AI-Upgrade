const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);
const b = Number(data[1]);
const c = Number(data[2]);
const d = Number(data[3]);
console.log(a + " " + b + " " + c + " " + d);
