const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const p = data.slice(2, 2 + n);   // p[0..n-1]: day d is p[d - 1]
let ans = 0;
// TODO: the best total of at least k days in a row
process.stdout.write(String(ans) + "\n");
