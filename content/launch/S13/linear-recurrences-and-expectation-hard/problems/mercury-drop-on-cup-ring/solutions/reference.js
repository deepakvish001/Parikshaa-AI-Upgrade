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

// weights[i] = [p, q, u, v] of cup i, for i = 1..n-1. Return the expected time modulo MOD.
function expectedSeconds(n, s, weights) {
  // time(i) = a x + b y + c z + e, with x, y, z the times of the cups 1, 2 and n-1
  const inverse = Array.from({ length: 101 }, (_, w) => power(w, MOD - 2));
  const form = [[0, 0, 1, 0], [0, 0, 0, 0], [1, 0, 0, 0], [0, 1, 0, 0]]; // form[i + 1] belongs to cup i
  for (let i = 1; i < n; i++) {
    const [p, q, u, v] = weights[i];
    const total = p + q + u + v;
    const now = [0, 0, 0, 0];
    for (let j = 0; j < 4; j++) {
      let sum = total * form[i + 1][j] - p * form[i - 1][j] - q * form[i][j] - u * form[i + 2][j];
      if (j === 3) sum -= total;
      sum %= MOD;
      if (sum < 0) sum += MOD;
      now[j] = mul(sum, inverse[v]);
    }
    form.push(now);
  }
  // cup n-1 is z, cup n is cup 0, cup n+1 is cup 1
  const rows = [form[n].slice(), form[n + 1].slice(), form[n + 2].slice()];
  rows[0][2] = (rows[0][2] + MOD - 1) % MOD;
  rows[2][0] = (rows[2][0] + MOD - 1) % MOD;
  for (let col = 0; col < 3; col++) {
    let at = col;
    while (at < 2 && rows[at][col] === 0) at++;
    [rows[at], rows[col]] = [rows[col], rows[at]];
    const w = power(rows[col][col], MOD - 2);
    rows[col] = rows[col].map((a) => mul(a, w));
    for (let r = 0; r < 3; r++) {
      if (r === col) continue;
      const f = (MOD - rows[r][col]) % MOD;
      rows[r] = rows[r].map((a, j) => (a + mul(f, rows[col][j])) % MOD);
    }
  }
  let answer = form[s + 1][3];
  for (let j = 0; j < 3; j++) answer = (answer + mul(form[s + 1][j], (MOD - rows[j][3]) % MOD)) % MOD;
  return answer;
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const [n, s] = data;
const weights = [null];
for (let i = 2; i < 4 * n - 2; i += 4) weights.push(data.slice(i, i + 4));
console.log(expectedSeconds(n, s, weights));
