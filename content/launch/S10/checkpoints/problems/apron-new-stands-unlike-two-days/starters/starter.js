const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 998244353;

// (a * b) % MOD without losing digits.
function mul(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

// y[i], z[i] are the stands of aircraft i on the last two days. Return the count modulo MOD.
function todayPlans(y, z) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
