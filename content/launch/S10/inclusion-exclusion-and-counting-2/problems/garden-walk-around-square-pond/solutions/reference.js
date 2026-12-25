const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

function mul(a, b) {
  const q = Math.floor((a * b) / MOD);
  let r = (Math.imul(a, b) - Math.imul(q, MOD)) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
}

function countWalks(n, m, x1, y1, x2, y2) {
  if (x1 === 0 && y1 === 0) return 0;
  const top = n + m;
  const fact = new Int32Array(top + 1).fill(1);
  const inverse = new Int32Array(top + 1).fill(1);
  for (let i = 1; i <= top; i++) fact[i] = mul(fact[i - 1], i);
  let result = 1;
  let base = fact[top];
  for (let e = MOD - 2; e > 0; e = Math.floor(e / 2), base = mul(base, base))
    if (e % 2 === 1) result = mul(result, base);
  inverse[top] = result;
  for (let i = top; i > 0; i--) inverse[i - 1] = mul(inverse[i], i);
  const walks = (dx, dy) => mul(mul(fact[dx + dy], inverse[dx]), inverse[dy]);
  let total = walks(n, m);
  if (x1 > 0)
    for (let y = y1; y <= y2; y++) total = (total + MOD - mul(walks(x1 - 1, y), walks(n - x1, m - y))) % MOD;
  if (y1 > 0)
    for (let x = x1; x <= x2; x++) total = (total + MOD - mul(walks(x, y1 - 1), walks(n - x, m - y1))) % MOD;
  return total;
}

console.log(countWalks(...data));
