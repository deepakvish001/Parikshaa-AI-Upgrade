const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const a = data.slice(2, 2 + n);   // a[0..n-1], the pass ids in log order
let ans = 0;
// TODO: count the blocks with exactly k different ids
process.stdout.write(String(ans) + "\n");
