const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], p = data[1];
const h = data.slice(2, 2 + n);
// TODO: the smallest possible largest altitude gap over p disjoint pairs
process.stdout.write("-1\n");
