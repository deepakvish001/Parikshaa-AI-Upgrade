const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const c = Number(data[0]);
const f = c * 9 / 5 + 32;   // exact: c * 9 is a multiple of 5
console.log(String(f));
