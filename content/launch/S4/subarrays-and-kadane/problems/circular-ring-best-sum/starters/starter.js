const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const v = data.slice(1, 1 + n);   // v[0..n-1]: shop 1 is v[0], and shop n is next to shop 1
let ans = 0;
// TODO: the best total of a block of consecutive shops around the ring
process.stdout.write(String(ans) + "\n");
