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

// 1 / probability of every colour of a box
function oddsOf(box) {
  const total = box.reduce((sum, w) => sum + w, 0);
  return box.map((w) => mul(total, power(w, MOD - 2)));
}

// boxA[c - 1] and boxB[c - 1] are the weights of colour c. Return the expectation modulo MOD.
function expectedBeads(pattern, boxA, boxB) {
  const n = pattern.length;
  const odds = [oddsOf(boxA), oddsOf(boxB)];
  // coin[s][j]: what 1 coin becomes over the first j beads if the first one comes from box s
  const coin = [[1], [1]];
  for (let i = 0; i < n; i++)
    for (let s = 0; s < 2; s++) coin[s].push(mul(coin[s][i], odds[(s + i) % 2][pattern[i] - 1]));
  const link = new Int32Array(n + 1);
  for (let i = 1, j = 0; i < n; i++) {
    while (j > 0 && pattern[i] !== pattern[j]) j = link[j];
    if (pattern[i] === pattern[j]) j++;
    link[i + 1] = j;
  }
  // money[last][start]: 0 is box A, 1 is box B
  const money = [[0, 0], [0, 0]];
  for (let j = n; j > 0; j = link[j])
    for (let last = 0; last < 2; last++) {
      const start = (last + j + 1) % 2;
      money[last][start] = (money[last][start] + coin[start][j]) % MOD;
    }
  // x = P(last bead from A) = (players from A) - (players from B)
  const gainA = (money[0][0] - money[0][1] + MOD) % MOD;
  const gainB = (money[1][0] - money[1][1] + MOD) % MOD;
  const x = mul(gainB, power((1 - gainA + gainB + MOD) % MOD, MOD - 2));
  const lastA = (money[0][0] + money[0][1]) % MOD;
  const lastB = (money[1][0] + money[1][1]) % MOD;
  return (mul(x, lastA) + mul((MOD + 1 - x) % MOD, lastB)) % MOD;
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const [n, m] = data;
console.log(expectedBeads(data.slice(2, 2 + n), data.slice(2 + n, 2 + n + m), data.slice(2 + n + m, 2 + n + 2 * m)));
