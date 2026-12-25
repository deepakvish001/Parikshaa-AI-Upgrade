const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const M = 998244353;
const mul = (a, b) => (((a * (b >>> 16)) % M) * 65536 + a * (b & 65535)) % M;

function power(b, e) {
  let r = 1;
  for (; e > 0; e = Math.floor(e / 2), b = mul(b, b)) if (e % 2 === 1) r = mul(r, b);
  return r;
}

function expectedPrize(k, a) {
  const n = a.length;
  a.sort((x, y) => x - y);
  const fact = new Array(n + 1).fill(1);
  const inv = new Array(n + 1).fill(1);
  for (let i = 1; i <= n; i++) fact[i] = mul(fact[i - 1], i);
  inv[n] = power(fact[n], M - 2);
  for (let i = n; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  const choose = (x, y) => (y >= 0 && y <= x ? mul(mul(fact[x], inv[y]), inv[x - y]) : 0);
  const total = choose(n, k);
  let answer = 0;
  for (let below = 1; below < n; below++) {
    const above = n - below;
    const fewBelow = (choose(above, k) + mul(below, choose(above, k - 1))) % M;
    const fewAbove = (choose(below, k) + mul(above, choose(below, k - 1))) % M;
    const good = (total - fewBelow - fewAbove + 2 * M) % M;
    answer = (answer + mul(a[below] - a[below - 1], good)) % M;
  }
  return mul(answer, power(total, M - 2));
}

console.log(expectedPrize(data[1], data.slice(2)));
