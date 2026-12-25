const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const M = 998244353;

// a * b mod M without leaving exact Number range
const mul = (a, b) => (((a * (b >>> 16)) % M) * 65536 + a * (b & 65535)) % M;

function power(b, e) {
  let r = 1;
  while (e > 0) {
    if (e & 1) r = mul(r, b);
    b = mul(b, b);
    e >>= 1;
  }
  return r;
}

const LIMIT = 200000;
const fact = new Array(LIMIT + 1).fill(1);
const inv = new Array(LIMIT + 1).fill(1);
for (let i = 1; i <= LIMIT; i++) fact[i] = mul(fact[i - 1], i);
inv[LIMIT] = power(fact[LIMIT], M - 2);
for (let i = LIMIT; i > 0; i--) inv[i - 1] = mul(inv[i], i);

function choose(a, b) {
  if (b < 0 || b > a) return 0;
  return mul(mul(fact[a], inv[b]), inv[a - b]);
}
// Each query is [n, g, k, j]. Return [putBack, keep] modulo M for each.
function couponChances(queries) {
  return queries.map(([n, g, k, j]) => {
    const one = power(n, M - 2);
    const back = mul(mul(choose(k, j), power(mul(g, one), j)), power(mul(n - g, one), k - j));
    const ways = mul(choose(g, j), choose(n - g, k - j));
    return [back, mul(ways, power(choose(n, k), M - 2))];
  });
}

const queries = [];
for (let t = 0; t < data[0]; t++) queries.push(data.slice(1 + 4 * t, 5 + 4 * t));
console.log(couponChances(queries).map((r) => r.join(" ")).join("\n"));
