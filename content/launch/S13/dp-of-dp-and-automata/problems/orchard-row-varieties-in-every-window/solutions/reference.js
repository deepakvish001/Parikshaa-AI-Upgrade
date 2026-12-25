const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

function countRows(n, w, t, k) {
  const full = (1 << (w - 1)) - 1;
  let cnt = new Array(full + 1).fill(0);
  cnt[0] = 1;
  for (let tree = 1; tree <= n; tree++) {
    const need = tree >= w ? t : 0;
    const after = new Array(full + 1).fill(0);
    for (let mask = 0; mask <= full; mask++) {
      const ways = cnt[mask];
      if (ways === 0) continue;
      let seen = 0;
      for (let rest = mask; rest; rest &= rest - 1) seen++;
      if (seen + 1 >= need) {
        const to = ((mask << 1) | 1) & full;
        after[to] = (after[to] + ways * (k - seen)) % MOD;
      }
      if (seen < need) continue;
      for (let p = 0; p < w - 1; p++) {
        if (((mask >> p) & 1) === 0) continue;
        const to = (((mask ^ (1 << p)) << 1) | 1) & full;
        after[to] = (after[to] + ways) % MOD;
      }
    }
    cnt = after;
  }
  return cnt.reduce((a, b) => a + b, 0) % MOD;
}

console.log(countRows(...data));
