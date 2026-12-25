const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

function mulMod(a, b) {
  return ((a * (b >>> 16)) % MOD * 65536 + a * (b & 65535)) % MOD;
}

function power(b, e) {
  let r = 1;
  b %= MOD;
  while (e > 0) {
    if (e % 2) r = mulMod(r, b);
    b = mulMod(b, b);
    e = Math.floor(e / 2);
  }
  return r;
}

function distinctBadges(n, s, k) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
