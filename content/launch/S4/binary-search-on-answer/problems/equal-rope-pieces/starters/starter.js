const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const L = data.slice(2, 2 + n);
let ans = 0;
// TODO: the largest whole length x that gives at least k pieces (0 if none)
process.stdout.write(ans + "\n");
