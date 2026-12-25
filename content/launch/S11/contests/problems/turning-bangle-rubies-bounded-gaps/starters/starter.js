const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 998244353;

function mul(x, y) {
  return (((x * (y >>> 15)) % MOD) * 32768 + x * (y & 32767)) % MOD;
}

function power(x, e) {
  let r = 1;
  for (; e > 0; e = Math.floor(e / 2), x = mul(x, x)) if (e % 2) r = mul(r, x);
  return r;
}

// Return the number of designs modulo 998244353.
function countBangles(n, m, a, b) {
  // TODO: your code here
  return 0;
}

function main() {
  // read the input, solve, print
}
main();
