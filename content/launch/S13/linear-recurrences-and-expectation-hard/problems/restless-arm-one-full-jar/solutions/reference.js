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

// beads[j] beads are in jar j. Return the expectation modulo MOD.
function expectedMoves(width, beads) {
  const m = width.length;
  const total = width.reduce((x, y) => x + y, 0);
  const n = beads.reduce((x, y) => x + y, 0);
  const inverse = Array.from({ length: n + 1 }, (_, x) => power(x, MOD - 2));
  let shares = 0;
  let value = (MOD + 1 - m) % MOD;
  for (let j = 0; j < m; j++) {
    const w = width[j];
    const up = power(w, MOD - 2);
    let [step, full, left] = [0, 0, 0]; // full, left: time to all n beads, from empty and from now
    for (let a = 0; a < n; a++) {
      // step = time from a beads to a + 1 beads
      const top = (n * total + mul((a * (total - w)) % MOD, step)) % MOD;
      step = mul(mul(top, inverse[n - a]), up);
      full = (full + step) % MOD;
      if (a >= beads[j]) left = (left + step) % MOD;
    }
    // shares proportional to 1 / full: at the end each empty jar counts the same
    const share = power(full, MOD - 2);
    shares = (shares + share) % MOD;
    value = (value + mul(left, share)) % MOD;
  }
  return mul(value, power(shares, MOD - 2));
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const m = data[0];
console.log(expectedMoves(data.slice(2, 2 + m), data.slice(2 + m, 2 + 2 * m)));
