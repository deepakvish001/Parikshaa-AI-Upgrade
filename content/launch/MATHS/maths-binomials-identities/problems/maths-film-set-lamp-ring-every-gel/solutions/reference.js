const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

function mul(a, b) {
  const q = Math.floor((a * b) / MOD);
  let r = (Math.imul(a, b) - Math.imul(q, MOD)) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
}

function power(b, e) {
  let r = 1;
  b %= MOD;
  while (e > 0) {
    if (e % 2 === 1) r = mul(r, b);
    b = mul(b, b);
    e = Math.floor(e / 2);
  }
  return r;
}

// q[i] is [n, k]. Return one answer for each, modulo 1000000007.
function lampRings(q) {
  return q.map(([n, k]) => {
    const choose = new Array(k + 1).fill(0);
    choose[0] = 1;
    for (let row = 1; row <= k; row++) for (let j = row; j > 0; j--) choose[j] = (choose[j] + choose[j - 1]) % MOD;
    const allUsed = (c) => {
      let s = 0;
      for (let j = 0; j <= k; j++) {
        const term = mul(choose[j], power(k - j, c));
        s = (s + (j % 2 ? MOD - term : term)) % MOD;
      }
      return s;
    };
    let total = 0;
    for (let d = 1; d * d <= n; d++) {
      if (n % d) continue;
      for (const turn of d * d === n ? [d] : [d, n / d]) {
        let phi = turn;
        let rest = turn;
        for (let p = 2; p * p <= rest; p++) {
          if (rest % p) continue;
          phi -= phi / p;
          while (rest % p === 0) rest /= p;
        }
        if (rest > 1) phi -= phi / rest;
        total = (total + mul(phi % MOD, allUsed(n / turn))) % MOD;
      }
    }
    if (n % 2) total = (total + mul(n % MOD, allUsed((n + 1) / 2))) % MOD;
    else total = (total + mul((n / 2) % MOD, (allUsed(n / 2 + 1) + allUsed(n / 2)) % MOD)) % MOD;
    return mul(total, power((2 * n) % MOD, MOD - 2));
  });
}

const q = [];
for (let i = 0; i < data[0]; i++) q.push([data[1 + 2 * i], data[2 + 2 * i]]);
console.log(lampRings(q).join("\n"));
