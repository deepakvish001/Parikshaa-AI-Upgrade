const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const v = data.slice(2, 2 + n);   // v[0..n-1]: day 1 is v[0]
// TODO: the best total of 2 blocks of k days that do not share a day
const ans = 0;
process.stdout.write(String(ans) + "\n");
