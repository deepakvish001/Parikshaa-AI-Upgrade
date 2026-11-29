const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const h = Number(data[0]);
const m = Number(data[1]);
const x = Math.abs(60 * (h % 12) - 11 * m);     // the gap in half-degrees
const angle2 = Math.min(x, 720 - x);
console.log(Math.floor(angle2 / 2) + "." + (angle2 % 2) * 5);
