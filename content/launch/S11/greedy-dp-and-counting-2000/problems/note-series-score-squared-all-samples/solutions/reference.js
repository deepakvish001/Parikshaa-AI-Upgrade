const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

function mul(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

// Return the sum of the squared scores over all samples, modulo 1000000007.
function totalScore(k, s) {
  const n = s.length;
  const fact = [1, 1];
  const inv = [1, 1];
  const rec = [0, 1];
  for (let i = 2; i <= n; i++) {
    rec.push(MOD - mul(Math.floor(MOD / i), rec[MOD % i]));
    fact.push(mul(fact[i - 1], i));
    inv.push(mul(inv[i - 1], rec[i]));
  }
  const choose = new Array(n + 1).fill(0);
  for (let m = k; m <= n; m++) choose[m] = mul(mul(fact[m], inv[k]), inv[m - k]);
  const notes = new Map();
  for (const v of s) notes.set(v, (notes.get(v) || 0) + 1);
  const many = new Map();
  for (const c of notes.values()) many.set(c, (many.get(c) || 0) + 1);
  const every = choose[n];
  let total = 0;
  for (const [f, a] of many) {
    total = (total + mul(a, (every - choose[n - f] + MOD) % MOD)) % MOD;
    for (const [g, b] of many) {
      const pairs = a * b - (f === g ? a : 0);
      if (pairs === 0 || f + g > n) continue;
      const both = (every - choose[n - f] - choose[n - g] + choose[n - f - g] + 2 * MOD) % MOD;
      total = (total + mul(pairs % MOD, both)) % MOD;
    }
  }
  return total;
}

console.log(String(totalScore(data[1], data.slice(2))));
