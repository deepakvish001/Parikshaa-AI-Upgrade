const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const P = 998244353;

// a * b modulo P without BigInt, for 0 <= a, b < P
function mul(a, b) {
  return (((a * (b >>> 16)) % P) * 65536 + a * (b & 65535)) % P;
}

// price[i][j] is for the point after row i and column j (both from 0).
function turningCost(r, c, price) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
