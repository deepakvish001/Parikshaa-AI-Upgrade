const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 998244353;

function times(x, y) {
  return (((x * (y >>> 16)) % MOD) * 65536 + x * (y & 65535)) % MOD;
}

function power(base, e) {
  let r = 1;
  while (e > 0) {
    if (e % 2 === 1) r = times(r, base);
    base = times(base, base);
    e = Math.floor(e / 2);
  }
  return r;
}

// a[0..n-1] are the chances in percent. Return the expected pulls mod 998244353.
function expectedPulls(n, a) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
