const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const a = data.slice(2, 2 + n);   // a[0..n-1], the house numbers in delivery order
let ans = 0;
// TODO: count the stretches with exactly k odd house numbers
process.stdout.write(String(ans) + "\n");
