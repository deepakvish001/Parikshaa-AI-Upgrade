const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function expectedChecks(levels, queries) {
  const M = 998244353;
  const mul = (x, y) => {
    const quotient = Math.floor((x * y) / M);
    let r = (Math.imul(x, y) - Math.imul(quotient, M)) | 0;
    if (r < 0) r += M;
    if (r >= M) r -= M;
    return r;
  };
  const inverse = new Array(101).fill(1);
  for (let v = 2; v <= 100; v++) inverse[v] = (M - mul(Math.floor(M / v), inverse[M % v])) % M;
  const total = [0];
  let last = 0;
  for (const [a, b, c] of levels) {
    last = mul((100 + mul(b, last) + mul(c, total[total.length - 1])) % M, inverse[a]);
    total.push((total[total.length - 1] + last) % M);
  }
  return queries.map(([s, t]) => (total[t] - total[s] + M) % M);
}

const n = data[0];
const q = data[1];
const levels = [];
for (let i = 0; i < n; i++) levels.push(data.slice(2 + 3 * i, 5 + 3 * i));
const queries = [];
for (let k = 0; k < q; k++) queries.push([data[2 + 3 * n + 2 * k], data[3 + 3 * n + 2 * k]]);
console.log(expectedChecks(levels, queries).join("\n"));
