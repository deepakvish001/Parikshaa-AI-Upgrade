const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

// Return the number of turned away buyers, added over all queues, mod MOD.
function turnedAway(n, m, f) {
  const last = m - f - 1;
  if (last < 0) return 0;
  const len = n + m;
  const top = Math.min(last, n);
  const times = (x, y) => (((x * (y >>> 16)) % MOD) * 65536 + x * (y & 65535)) % MOD;
  const inv = new Int32Array(top + 2);
  inv[1] = 1;
  for (let i = 2; i <= top; i++) inv[i] = MOD - times(Math.floor(MOD / i), inv[MOD % i]);
  let term = 1;
  let total = 0;
  for (let j = 0; j <= top; j++) {
    if (j) term = times(times(term, len - j + 1), inv[j]);
    total = (total + term) % MOD;
  }
  return (total + times(term, (last - top) % MOD)) % MOD;
}

console.log(turnedAway(data[0], data[1], data[2]));
