const MOD = 998244353;
// a * b % MOD without BigInt: the quotient from doubles, the remainder from the low 32 bits.
function mul(a, b) {
  const q = Math.floor((a * b) / MOD);
  let r = (Math.imul(a, b) - Math.imul(q, MOD)) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
}

function power(b, e) {
  let r = 1;
  for (; e > 0; e = Math.floor(e / 2), b = mul(b, b)) if (e % 2 === 1) r = mul(r, b);
  return r;
}

function ntt(a, back) {
  const n = a.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) [a[i], a[j]] = [a[j], a[i]];
  }
  const root = new Int32Array(Math.max(1, n / 2));
  for (let len = 2; len <= n; len *= 2) {
    const half = len / 2;
    let w = power(3, (MOD - 1) / len);
    if (back) w = power(w, MOD - 2);
    root[0] = 1;
    for (let i = 1; i < half; i++) root[i] = mul(root[i - 1], w);
    for (let s = 0; s < n; s += len)
      for (let i = 0; i < half; i++) {
        const u = a[s + i];
        const v = mul(a[s + i + half], root[i]);
        a[s + i] = u + v >= MOD ? u + v - MOD : u + v;
        a[s + i + half] = u - v < 0 ? u - v + MOD : u - v;
      }
  }
  if (back) {
    const f = power(n, MOD - 2);
    for (let i = 0; i < n; i++) a[i] = mul(a[i], f);
  }
}

function multiply(a, b, keep) {
  let n = 1;
  while (n < a.length + b.length - 1 || n < keep) n *= 2;
  const x = new Int32Array(n);
  const y = new Int32Array(n);
  x.set(a);
  y.set(b);
  ntt(x, false);
  ntt(y, false);
  for (let i = 0; i < n; i++) x[i] = mul(x[i], y[i]);
  ntt(x, true);
  return x.slice(0, keep);
}

// n is a BigInt. Return the number of valid chains of n units, modulo MOD.
function countChains(n, a, b, c) {
  const top = Math.max(a, b);
  const fact = new Int32Array(top + 1).fill(1);
  for (let i = 1; i <= top; i++) fact[i] = mul(fact[i - 1], i);
  const back = fact.map((x) => power(x, MOD - 2));
  const left = new Int32Array(a + 1);
  const right = new Int32Array(b + 1);
  for (let i = 0; i <= a; i++) left[i] = mul(mul(fact[a], back[i]), back[a - i]);
  for (let i = 0; i <= b; i++) {
    right[i] = mul(mul(fact[b], back[i]), back[b - i]);
    if ((b - i) % 2 === 1) right[i] = MOD - right[i];
  }
  const coef = multiply(left, right, a + b + 1);
  const e = Number(n % BigInt(MOD - 1));
  let total = 0;
  for (let j = 0; j <= a + b; j++) {
    const base = 2 * j - a - b + c;
    if (base !== 0) total = (total + mul(coef[j], power((base + MOD) % MOD, e))) % MOD;
  }
  return mul(total, power(power(2, a + b), MOD - 2));
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
console.log(countChains(BigInt(data[0]), Number(data[1]), Number(data[2]), Number(data[3])));
