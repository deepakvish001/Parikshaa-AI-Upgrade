const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const M = 1000000007;
const N = 200003;
function mul(a, b) {
  return (((a * (b >>> 16)) % M) * 65536 + a * (b & 65535)) % M;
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

// queries[t] = [L, R, k]. Return the totals modulo 1000000007.
function teaBills(queries) {
  const fact = new Array(N).fill(1);
  const inv = new Array(N).fill(1);
  for (let i = 1; i < N; i++) fact[i] = mul(fact[i - 1], i);
  inv[N - 1] = power(fact[N - 1], M - 2);
  for (let i = N - 1; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  const choose = (a, b) => (b > a ? 0 : mul(mul(fact[a], inv[b]), inv[a - b]));
  const upto = (n, k) => (mul(choose(n + 1, k + 2), k + 1) + mul(choose(n + 1, k + 1), k)) % M;
  return queries.map(([low, high, k]) => (upto(high, k) - upto(low - 1, k) + M) % M);
}

const queries = [];
for (let t = 0; t < data[0]; t++) queries.push(data.slice(1 + 3 * t, 4 + 3 * t));
console.log(teaBills(queries).join("\n"));
