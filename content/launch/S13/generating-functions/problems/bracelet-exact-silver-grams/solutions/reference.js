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

// The coefficients 0..top of (c_0 + c_1 y + ... + c_m y^m)^e.
function powerTerms(kinds, e, top, inv) {
  const m = kinds.length - 1;
  const under = power(kinds[0], MOD - 2);
  const f = new Int32Array(top + 1);
  f[0] = power(kinds[0], e);
  for (let g = 1; g <= top; g++) {
    let total = 0;
    for (let i = 1; i <= m && i <= g; i++) {
      let factor = (i * (e + 1) - g) % MOD;
      if (factor < 0) factor += MOD;
      total += mul(mul(factor, kinds[i]), f[g - i]);
    }
    f[g] = mul(mul(total % MOD, inv[g]), under);
  }
  return f;
}

function phi(d) {
  let out = d;
  for (let p = 2; p * p <= d; p++)
    if (d % p === 0) {
      out -= out / p;
      while (d % p === 0) d /= p;
    }
  return d > 1 ? out - out / d : out;
}

// kinds[i] is the number of kinds of beads with i grams. Return the number of bracelets.
function countBracelets(n, w, kinds) {
  const inv = new Int32Array(w + 2);
  inv[1] = 1;
  for (let i = 2; i <= w; i++) inv[i] = mul(MOD - Math.floor(MOD / i), inv[MOD % i]);
  let fixed = 0;
  const turn = (d) => {
    if (w % d === 0) fixed += mul(phi(d), powerTerms(kinds, n / d, w / d, inv)[w / d]);
  };
  for (let d = 1; d * d <= n; d++)
    if (n % d === 0) {
      turn(d);
      if (d * d !== n) turn(n / d);
    }
  const half = Math.floor(n / 2);
  const top = Math.floor(w / 2);
  if (n % 2 === 1) {
    const pairs = powerTerms(kinds, half, top, inv);
    kinds.forEach((c, i) => {
      if (i <= w && (w - i) % 2 === 0) fixed += mul(mul(n, c), pairs[(w - i) / 2]);
    });
  } else {
    if (w % 2 === 0) fixed += mul(half, powerTerms(kinds, half, top, inv)[top]);
    const pairs = powerTerms(kinds, half - 1, top, inv);
    kinds.forEach((a, i) =>
      kinds.forEach((b, j) => {
        if (i + j <= w && (w - i - j) % 2 === 0) fixed += mul(mul(half, mul(a, b)), pairs[(w - i - j) / 2]);
      }),
    );
  }
  return mul(fixed % MOD, power((2 * n) % MOD, MOD - 2));
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
console.log(countBracelets(data[0], data[2], data.slice(3, 4 + data[1])));
