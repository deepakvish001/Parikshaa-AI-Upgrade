const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const MOD = 1000000007;

// a * b mod MOD without leaving exact doubles
function mul(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

function power(b, e) {
  let r = 1;
  for (b %= MOD; e > 0; e >>= 1, b = mul(b, b))
    if (e & 1) r = mul(r, b);
  return r;
}

// Question j has n[j] cots, m[j] colours and k[j] matching pairs. Return the list of answers.
function countColourings(q, n, m, k) {
  let top = 0;
  for (const x of n) top = Math.max(top, x);
  const fact = new Int32Array(top + 1), inv = new Int32Array(top + 1);
  fact[0] = 1;
  for (let i = 1; i <= top; i++) fact[i] = mul(fact[i - 1], i);
  inv[top] = power(fact[top], MOD - 2);
  for (let i = top; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  const choose = (a, b) => (b < 0 || b > a ? 0 : mul(mul(fact[a], inv[b]), inv[a - b]));
  const out = [];
  for (let j = 0; j < q; j++) {
    let answer = 0;
    if (2 * k[j] <= n[j]) {
      const left = n[j] - k[j];
      const places = (choose(left, k[j]) + choose(left - 1, k[j] - 1)) % MOD;
      const other = m[j] - 1;
      const paint = (power(other, left) + (left % 2 === 0 ? other : MOD - other)) % MOD;
      answer = mul(places, paint);
    }
    out.push(answer);
  }
  return out;
}

const q = data[0];
const n = [], m = [], k = [];
for (let j = 0; j < q; j++) {
  n.push(data[1 + 3 * j]);
  m.push(data[2 + 3 * j]);
  k.push(data[3 + 3 * j]);
}
console.log(countColourings(q, n, m, k).join("\n"));
