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
  const hundredth = power(100, MOD - 2);
  let alive = 1;
  let total = 0;
  for (let i = 0; i < n - 1; i++) {
    total = (total + alive) % MOD;
    alive = times(times(alive, 100 - a[i]), hundredth);
  }
  const tail = times(100, power(a[n - 1], MOD - 2));
  return (total + times(alive, tail)) % MOD;
}

const n = data[0];
console.log(expectedPulls(n, data.slice(1, n + 1)));
