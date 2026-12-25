const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

function mul(a, b) {
  const q = Math.floor((a * b) / MOD);
  let r = (Math.imul(a, b) - Math.imul(q, MOD)) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
}

function countReplantings(old, pots) {
  const n = old.length;
  const fact = new Int32Array(n + 1).fill(1);
  const inverse = new Int32Array(n + 1).fill(1);
  for (let i = 1; i <= n; i++) fact[i] = mul(fact[i - 1], i);
  let result = 1;
  let base = fact[n];
  for (let e = MOD - 2; e > 0; e = Math.floor(e / 2), base = mul(base, base))
    if (e % 2 === 1) result = mul(result, base);
  inverse[n] = result;
  for (let i = n; i > 0; i--) inverse[i - 1] = mul(inverse[i], i);
  const beds = new Array(n + 1).fill(0);
  const have = new Array(n + 1).fill(0);
  for (const colour of old) beds[colour]++;
  for (const colour of pots) have[colour]++;
  let forced = [1];
  for (let colour = 1; colour <= n; colour++) {
    const a = beds[colour];
    const b = have[colour];
    if (!a || !b) continue;
    const d = Math.min(a, b);
    const product = new Array(forced.length + d).fill(0);
    for (let j = 0; j <= d; j++) {
      const rook = mul(mul(mul(mul(fact[a], inverse[a - j]), fact[b]), inverse[b - j]), inverse[j]);
      for (let i = 0; i < forced.length; i++) product[i + j] = (product[i + j] + mul(rook, forced[i])) % MOD;
    }
    forced = product;
  }
  let total = 0;
  for (let j = 0; j < forced.length; j++) {
    const term = mul(forced[j], fact[n - j]);
    total = (total + (j % 2 === 0 ? term : MOD - term)) % MOD;
  }
  for (const b of have) total = mul(total, inverse[b]);
  return total;
}

const n = data[0];
console.log(countReplantings(data.slice(1, n + 1), data.slice(n + 1)));
