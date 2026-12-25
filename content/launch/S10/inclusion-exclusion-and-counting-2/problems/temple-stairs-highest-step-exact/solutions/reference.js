const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

function mul(a, b) {
  const q = Math.floor((a * b) / MOD);
  let r = (Math.imul(a, b) - Math.imul(q, MOD)) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
}

function countClimbs(n, a, b, h) {
  if (Math.max(a, b) > h || (n + b - a) % 2 !== 0) return 0;
  const inverse = new Int32Array(n + 2).fill(1);
  const row = new Int32Array(n + 1).fill(1);
  for (let i = 2; i <= n; i++) inverse[i] = MOD - mul(Math.floor(MOD / i), inverse[MOD % i]);
  for (let j = 1; j <= n; j++) row[j] = mul(mul(row[j - 1], n - j + 1), inverse[j]);
  const take = (start, period) => {
    let value = 0;
    for (let j = ((start % period) + period) % period; j <= n; j += period) value += row[j];
    return value % MOD;
  };
  const capped = (top) =>
    Math.max(a, b) > top ? 0 : take((n + b - a) / 2, top + 2) - take((n + a + b + 2) / 2, top + 2);
  return (((capped(h) - capped(h - 1)) % MOD) + MOD) % MOD;
}

console.log(countClimbs(data[0], data[1], data[2], data[3]));
