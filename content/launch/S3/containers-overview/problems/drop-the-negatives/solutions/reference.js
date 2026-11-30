// filter builds a new array of the kept numbers, in order: O(n).
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const a = data.slice(1, 1 + n).map(Number);
const kept = a.filter((x) => x >= 0);
process.stdout.write((kept.length ? kept.join(" ") : "NONE") + "\n" + (n - kept.length) + "\n");
