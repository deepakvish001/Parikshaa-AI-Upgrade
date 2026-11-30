const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], m = data[1];
// a[i][j] is data[2 + i * m + j], 0-based
let best = 0;
// TODO: find the largest total of a block of plots (at least 1 plot)
process.stdout.write(String(best) + "\n");
