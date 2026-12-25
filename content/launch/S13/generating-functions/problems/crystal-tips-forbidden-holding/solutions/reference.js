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

// questions is an array of [n, k, r]. Return the array of answers.
function countCrystals(questions) {
  let top = 1;
  for (const [n] of questions) top = Math.max(top, n);
  const fact = new Int32Array(top + 1).fill(1);
  const back = new Int32Array(top + 1).fill(1);
  for (let i = 1; i <= top; i++) fact[i] = mul(fact[i - 1], i);
  back[top] = power(fact[top], MOD - 2);
  for (let i = top; i > 0; i--) back[i - 1] = mul(back[i], i);
  return questions.map(([n, k, r]) => {
    const inner = n - k;
    let total = 0;
    for (let j = 0; j <= inner; j++) {
      const u = inner - j;
      const extra = n - 1 - r * j - u; // what is left after 1 for each free number
      if (extra < 0) break;
      let ways = extra === 0 ? 1 : 0;
      if (u > 0) ways = mul(mul(fact[extra + u - 1], back[extra]), back[u - 1]);
      const term = mul(mul(ways, back[j]), back[u]);
      total = (total + (j % 2 === 0 ? term : MOD - term)) % MOD;
    }
    // rows: C(n, k) * inner! * total, and one of n turns is a crystal
    return mul(mul(fact[n - 1], back[k]), total);
  });
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const questions = [];
for (let i = 0; i < data[0]; i++) questions.push(data.slice(1 + 3 * i, 4 + 3 * i));
console.log(countCrystals(questions).join("\n"));
