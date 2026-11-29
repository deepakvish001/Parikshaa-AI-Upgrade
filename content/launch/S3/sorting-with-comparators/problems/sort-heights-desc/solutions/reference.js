// JavaScript numbers are doubles: y - x is exact here (|y - x| <= 4 * 10^9 < 2^53), so it is a safe comparator.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const h = data.slice(1, 1 + n).map(Number);
h.sort((x, y) => y - x);
process.stdout.write(h.join(" ") + "\n");
