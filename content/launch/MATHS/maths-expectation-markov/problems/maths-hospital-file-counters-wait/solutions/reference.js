const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// f, s, b are indexed from 1. Return the answer of every query [x, y] mod 998244353.
function counterDays(n, f, s, b, queries) {
  const M = 998244353;
  const mul = (a, c) => ((a * (c >>> 16)) % M * 65536 + a * (c & 65535)) % M;
  const inv = [0, 1];
  for (let k = 2; k <= 100; k++) inv.push(M - mul(Math.floor(M / k), inv[M % k]));
  const total = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    const back = 100 - f[i] - s[i];
    const days = mul((100 + mul(back, (total[i - 1] - total[b[i] - 1] + M) % M)) % M, inv[f[i]]);
    total[i] = (total[i - 1] + days) % M;
  }
  return queries.map(([x, y]) => (total[y - 1] - total[x - 1] + M) % M);
}

const n = data[0], q = data[1];
const f = [0], s = [0], b = [0];
for (let i = 0; i < n; i++) {
  f.push(data[2 + 3 * i]);
  s.push(data[3 + 3 * i]);
  b.push(data[4 + 3 * i]);
}
const queries = [];
for (let k = 0; k < q; k++) queries.push([data[2 + 3 * n + 2 * k], data[3 + 3 * n + 2 * k]]);
console.log(counterDays(n, f, s, b, queries).join("\n"));
