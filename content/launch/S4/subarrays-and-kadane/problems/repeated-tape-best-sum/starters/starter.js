const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const v = data.slice(2, 2 + n);   // the pattern, v[0..n-1]
let ans = 0;
// TODO: the largest total of a piece of the roll (k copies of v, at least 1 strip)
process.stdout.write(String(ans) + "\n");
