const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 998244353;

// product modulo MOD without losing digits
function mul(a, b) {
  const q = Math.floor((a * b) / MOD);
  let r = (Math.imul(a, b) - Math.imul(q, MOD)) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
}

function transform(a) {
  for (let h = 1; h < a.length; h *= 2)
    for (let i = 0; i < a.length; i += 2 * h)
      for (let j = i; j < i + h; j++) {
        const u = a[j], v = a[j + h];
        a[j] = (u + v) % MOD;
        a[j + h] = (u - v + MOD) % MOD;
      }
}

// Return the 2^m counts modulo 998244353.
function stampCounts(m, k, code) {
  const n = code.length;
  const size = 1 << m;
  const f = new Array(size).fill(0);
  const res = new Array(size).fill(0);
  for (const c of code) f[c]++;
  transform(f);
  const q = n - 1;
  for (let s = 0; s < size; s++) {
    const sign = f[s];
    let a = 0, b = 1;
    for (let i = 29; i >= 0; i--) {
      const na = mul(a, (2 * b - mul(sign, a) + MOD) % MOD);
      const nb = (mul(b, b) - mul(q, mul(a, a)) + MOD) % MOD;
      a = na;
      b = nb;
      if (((k - 1) >> i) & 1) {
        const c = (mul(sign, b) - mul(q, a) + MOD) % MOD;
        a = b;
        b = c;
      }
    }
    res[s] = (mul(sign, b) - mul(n, a) + MOD) % MOD;
  }
  transform(res);
  let share = 1, base = size, e = MOD - 2;
  for (; e > 0; e >>= 1, base = mul(base, base)) if (e & 1) share = mul(share, base);
  return res.map((v) => mul(v, share));
}

const [m, n, k] = data;
console.log(stampCounts(m, k, data.slice(3, 3 + n)).join(" "));
