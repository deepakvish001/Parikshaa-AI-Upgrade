const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countMelodies(m, L, banned) {
  const MOD = 1000000007;
  const mu = new Int32Array(m + 1);
  mu[1] = 1;
  for (let d = 1; d <= m; d++) for (let x = 2 * d; x <= m; x += d) mu[x] -= mu[d];
  const ok = new Uint8Array(m + 1).fill(1);
  ok[0] = 0;
  for (const x of banned) ok[x] = 0;
  const ways = Float64Array.from(ok);
  for (let s = 1; s < L; s++) {
    const next = new Float64Array(m + 1);
    for (let d = 1; d <= m; d++) {
      if (!mu[d]) continue;
      let value = 0;
      for (let x = d; x <= m; x += d) value += ways[x];
      value = (value % MOD) * mu[d];
      for (let x = d; x <= m; x += d) next[x] += value;
    }
    for (let x = 1; x <= m; x++) ways[x] = ok[x] ? ((next[x] % MOD) + MOD) % MOD : 0;
  }
  let total = 0;
  for (const v of ways) total = (total + v) % MOD;
  return total;
}

console.log(String(countMelodies(data[0], data[1], data.slice(3, 3 + data[2]))));
