const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const r = Number(data[1]);
const c = Number(data[2]);
const rows = 1 + (r > 1 ? 1 : 0) + (r < n ? 1 : 0);
const cols = 1 + (c > 1 ? 1 : 0) + (c < n ? 1 : 0);
console.log(rows * cols - 1);
