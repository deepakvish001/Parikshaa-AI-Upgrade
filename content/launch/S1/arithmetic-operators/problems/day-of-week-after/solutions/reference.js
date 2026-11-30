const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const d = Number(data[0]);
const n = Number(data[1]);
console.log((d + n) % 7);
