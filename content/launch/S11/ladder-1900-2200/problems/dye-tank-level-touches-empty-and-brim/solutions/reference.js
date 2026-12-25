const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const MOD = 1000000007;
function times(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

// Levels 0..h, start s, end e, n moves of +1 or -1. Return the count mod 1000000007.
function countDays(n, h, s, e) {
  const fact = new Int32Array(n + 1), inverse = new Int32Array(n + 1);
  fact[0] = 1;
  for (let i = 1; i <= n; i++) fact[i] = times(fact[i - 1], i);
  let base = fact[n], power = MOD - 2, result = 1;
  while (power > 0) {
    if (power & 1) result = times(result, base);
    base = times(base, base);
    power >>= 1;
  }
  inverse[n] = result;
  for (let i = n; i > 0; i--) inverse[i - 1] = times(inverse[i], i);
  const band = (low, high) => {
    if (!(low <= s && s <= high && low <= e && e <= high)) return 0;
    const a = s - low, b = e - low, period = 2 * (high - low + 2);
    let total = 0;
    for (let turn = 0; turn < 2; turn++) {
      const shift = turn === 0 ? b - a : b + a + 2;
      for (let move = (((shift + n) % period) + period) % period - n; move <= n; move += period) {
        if ((n + move) & 1) continue;
        const up = (n + move) / 2;
        const ways = times(inverse[up], inverse[n - up]);
        total = (total + (turn === 0 ? ways : MOD - ways)) % MOD;
      }
    }
    return times(total, fact[n]);
  };
  return (band(0, h) + MOD - band(1, h) + MOD - band(0, h - 1) + band(1, h - 1)) % MOD;
}

console.log(String(countDays(data[0], data[1], data[2], data[3])));
