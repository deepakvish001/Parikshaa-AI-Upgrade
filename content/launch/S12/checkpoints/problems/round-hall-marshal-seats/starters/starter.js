const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;
const mul = (x, y) => (((x * (y >>> 16)) % MOD) * 65536 + x * (y & 65535)) % MOD;

function power(x, e) {
  let r = 1;
  for (; e > 0; e >>= 1, x = mul(x, x)) if (e & 1) r = mul(r, x);
  return r;
}

function countPlans(n, k, a, b) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
