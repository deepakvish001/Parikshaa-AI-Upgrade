const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);
const b = Number(data[1]);
console.log(Math.min(a, b) + " " + Math.max(a, b));
