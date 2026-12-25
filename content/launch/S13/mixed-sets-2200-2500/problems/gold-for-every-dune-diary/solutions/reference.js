const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

// a * b % MOD without passing 2^53
function mul(a, b) {
  return ((((a * (b >>> 16)) % MOD) * 65536) % MOD + a * (b & 65535)) % MOD;
}

// gold[k] is paid for exactly k different dunes, k = 1..n+1 (gold[0] is not used).
function diaryGold(n, d, gold) {
  d = Math.abs(d);
  if (d > n || (n - d) % 2 === 1) return 0;
  const inverse = new Float64Array(n + 2).fill(1);
  for (let i = 2; i <= n; i++) inverse[i] = mul(MOD - Math.floor(MOD / i), inverse[MOD % i]);
  const row = new Float64Array(n + 1).fill(1);
  for (let i = 0; i < n; i++) row[i + 1] = mul((row[i] * (n - i)) % MOD, inverse[i + 1]);
  const pre = new Float64Array(n + 2);
  for (let i = 0; i <= n; i++) pre[i + 1] = pre[i] + row[i];
  const middle = (n + d) / 2;
  const inside = new Float64Array(n + 3);
  let total = 0;
  for (let k = d + 1; k <= n + 1; k++) {
    const period = k + 1, starts = k - d;
    let direct = 0, mirrored = 0;
    for (let i = (middle % period) - period; i <= n; i += period) {
      if (i >= 0) direct += row[i];
      const lo = Math.max(i + 1, 0), hi = Math.min(i + starts, n);
      if (lo <= hi) mirrored += pre[hi + 1] - pre[lo];
    }
    inside[k + 1] = ((((direct % MOD) * starts - mirrored) % MOD) + MOD) % MOD;
    const exact = inside[k + 1] - 2 * inside[k] + inside[k - 1];
    total = (total + exact * gold[k]) % MOD;
  }
  return (total + MOD) % MOD;
}

const n = data[0], d = data[1];
console.log(diaryGold(n, d, [0, ...data.slice(2)]));
