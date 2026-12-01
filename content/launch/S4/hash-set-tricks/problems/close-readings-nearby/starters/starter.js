const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], k = data[pos++], t = data[pos++];
const a = [0];   // a[1..n]
for (let i = 1; i <= n; i++) a.push(data[pos++]);
// TODO: find the smallest j that has an i with j - i <= k and |a[i] - a[j]| <= t,
// and for it the largest such i. Print "i j", or -1 if there is none.
process.stdout.write("0 0\n");
