const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

function mul(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

function power(b, e) {
  let r = 1;
  for (; e > 0; e >>= 1) {
    if (e & 1) r = mul(r, b);
    b = mul(b, b);
  }
  return r;
}

// queries holds values of n. Return one answer for each, modulo 1000000007.
function threadPatterns(queries) {
  const top = 2 * Math.max(...queries);
  const fact = new Int32Array(top + 1);
  const inv = new Int32Array(top + 1);
  fact[0] = 1;
  for (let i = 1; i <= top; i++) fact[i] = mul(fact[i - 1], i);
  inv[top] = power(fact[top], MOD - 2);
  for (let i = top; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  const phi = new Int32Array(top + 1);
  for (let i = 0; i <= top; i++) phi[i] = i;
  for (let p = 2; p <= top; p++) {
    if (phi[p] === p) for (let x = p; x <= top; x += p) phi[x] -= phi[x] / p;
  }
  const choose = (a, b) => mul(mul(fact[a], inv[b]), inv[a - b]);
  return queries.map((n) => {
    let total = 0;
    for (let low = 1; low * low <= 2 * n; low++) {
      if ((2 * n) % low) continue;
      for (const d of low * low === 2 * n ? [low] : [low, (2 * n) / low]) {
        let fixed = 0;
        if (d === 1) fixed = mul(choose(2 * n, n), power(n + 1, MOD - 2));
        else if (d === 2) fixed = choose(n, Math.floor(n / 2));
        else if (n % d === 0) fixed = choose((2 * n) / d, n / d);
        total = (total + mul(phi[d], fixed)) % MOD;
      }
    }
    return mul(total, power(2 * n, MOD - 2));
  });
}

console.log(threadPatterns(data.slice(1)).join("\n"));
