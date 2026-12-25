const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

function mul(a, b) {
  const q = Math.floor((a * b) / MOD);
  let r = (Math.imul(a, b) - Math.imul(q, MOD)) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
}

function countTyings(n, ties) {
  const fact = new Int32Array(n + 2).fill(1);
  const inverse = new Int32Array(n + 2).fill(1);
  for (let i = 1; i <= n + 1; i++) fact[i] = mul(fact[i - 1], i);
  let result = 1;
  let base = fact[n + 1];
  for (let e = MOD - 2; e > 0; e = Math.floor(e / 2), base = mul(base, base))
    if (e % 2 === 1) result = mul(result, base);
  inverse[n + 1] = result;
  for (let i = n + 1; i > 0; i--) inverse[i - 1] = mul(inverse[i], i);
  const regions = (f) => (f % 2 ? 0 : mul(mul(fact[f], inverse[f / 2]), inverse[f / 2 + 1]));
  const other = new Int32Array(n + 1);
  for (const [a, b] of ties) {
    other[a] = b;
    other[b] = a;
  }
  let total = 1;
  const waiting = [];
  const free = [0];
  for (let peg = 1; peg <= n; peg++) {
    const mate = other[peg];
    if (!mate) free[free.length - 1]++;
    else if (mate > peg) {
      waiting.push(mate);
      free.push(0);
    } else {
      if (waiting.pop() !== peg) return 0;
      total = mul(total, regions(free.pop()));
    }
  }
  return mul(total, regions(free[0]));
}

const [n, m] = data;
const ties = [];
for (let i = 0; i < m; i++) ties.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(countTyings(n, ties));
