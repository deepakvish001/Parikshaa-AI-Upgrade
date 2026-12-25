const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

function mul(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

function power(b, e) {
  let r = 1;
  for (; e > 0; e = Math.floor(e / 2), b = mul(b, b)) if (e % 2) r = mul(r, b);
  return r;
}

// Return the sum of the squared master codes of all teams, modulo 1000000007.
function totalSquares(k, v) {
  const n = v.length;
  const fact = [1];
  for (let i = 1; i <= n; i++) fact.push(mul(fact[i - 1], i));
  const inv = new Array(n + 1);
  inv[n] = power(fact[n], MOD - 2);
  for (let i = n; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  const choose = (a, b) => mul(mul(fact[a], inv[b]), inv[a - b]);
  const seen = new Array(n + 1).fill(-1);
  const signed = (m) => {
    if (seen[m] < 0) {
      let total = 0;
      for (let j = Math.max(0, k - (n - m)); j <= Math.min(m, k); j++) {
        const ways = mul(choose(m, j), choose(n - m, k - j));
        total = (total + (j & 1 ? MOD - ways : ways)) % MOD;
      }
      seen[m] = total;
    }
    return seen[m];
  };
  const has = new Array(30).fill(0);
  const differ = [];
  for (let p = 0; p < 30; p++) differ.push(new Array(30).fill(0));
  for (const x of v) {
    for (let p = 0; p < 30; p++) {
      const bp = (x >> p) & 1;
      has[p] += bp;
      for (let q = 0; q < 30; q++) differ[p][q] += bp ^ ((x >> q) & 1);
    }
  }
  const every = signed(0);
  let answer = 0;
  for (let p = 0; p < 30; p++) {
    for (let q = 0; q < 30; q++) {
      const both = (every - signed(has[p]) - signed(has[q]) + signed(differ[p][q]) + 2 * MOD) % MOD;
      answer = (answer + mul(both, power(2, p + q))) % MOD;
    }
  }
  return mul(answer, power(4, MOD - 2));
}

console.log(String(totalSquares(data[1], data.slice(2))));
