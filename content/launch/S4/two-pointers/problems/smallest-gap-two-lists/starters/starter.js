const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], m = data[1];
const a = data.slice(2, 2 + n), b = data.slice(2 + n, 2 + n + m);
let best = 0;
// TODO: the smallest |a[i] - b[j]|
process.stdout.write(best + "\n");
