const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

// a * b modulo MOD without losing digits
function mul(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

function power(b, e) {
  let r = 1;
  while (e > 0) {
    if (e % 2 === 1) r = mul(r, b);
    b = mul(b, b);
    e = Math.floor(e / 2);
  }
  return r;
}

// Return for each title the number of rows where its copies are not together.
function splitRows(c) {
  let s = 0;
  for (const x of c) s += x;
  const fact = new Array(s + 1).fill(1);
  const inv = new Array(s + 1).fill(1);
  for (let i = 1; i <= s; i++) fact[i] = mul(fact[i - 1], i);
  inv[s] = power(fact[s], MOD - 2);
  for (let i = s; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  let base = 1;
  for (const x of c) base = mul(base, inv[x]);
  const total = mul(fact[s], base);
  return c.map((x) => (total - mul(mul(fact[s - x + 1], base), fact[x]) + MOD) % MOD);
}

console.log(splitRows(data.slice(1)).join(" "));
