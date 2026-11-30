// The default sort() compares as TEXT ("100" < "9"), so a number comparator is needed.
// x - y is safe here: the scores are at most 10^6.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const a = data.slice(1, 1 + n).map(Number);
a.sort((x, y) => x - y);
process.stdout.write(a[Math.floor(n / 2)] + "\n");
