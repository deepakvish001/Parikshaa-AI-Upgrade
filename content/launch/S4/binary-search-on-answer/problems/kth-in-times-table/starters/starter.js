const [n, m, k] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
// TODO: the k-th smallest number of the n x m times table (repeats count)
let ans = 0;
process.stdout.write(ans + "\n");
