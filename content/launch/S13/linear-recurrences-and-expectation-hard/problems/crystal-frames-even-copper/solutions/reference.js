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

// The sum over all frames of weight^(number of copper rods).
function weightedFrames(n, d, rods, weight) {
  const size = n - 1; // the last atom is left out
  const width = 2 * d + 1;
  const band = Array.from({ length: n }, () => new Array(width).fill(0)); // band[r][j - r + d] is the entry (r, j)
  const addTo = (r, j, w) => {
    band[r][j - r + d] = (band[r][j - r + d] + w) % MOD;
  };
  for (const [u, v, c] of rods) {
    const w = c === 1 ? weight : 1;
    addTo(u - 1, u - 1, w);
    addTo(v - 1, v - 1, w);
    if (v < n) {
      addTo(u - 1, v - 1, MOD - w);
      addTo(v - 1, u - 1, MOD - w);
    }
  }
  // rows that can still have a number in the current column, all cut to start there
  const active = [];
  for (let r = 0; r < Math.min(d, size); r++) active.push(band[r].slice(d - r).concat(new Array(d - r).fill(0)));
  let result = 1;
  for (let col = 0; col < size; col++) {
    if (col + d < size) active.push(band[col + d]);
    const at = active.findIndex((row) => row[0] !== 0);
    if (at === -1) return 0;
    if (at > 0) {
      [active[0], active[at]] = [active[at], active[0]];
      result = (MOD - result) % MOD;
    }
    const top = active.shift();
    const inverse = power(top[0], MOD - 2);
    for (const row of active) {
      const f = (MOD - mul(row[0], inverse)) % MOD;
      for (let j = 1; j < width; j++) row[j - 1] = (row[j] + mul(f, top[j])) % MOD;
      row[width - 1] = 0;
    }
    result = mul(result, top[0]);
  }
  return result;
}

// rods is an array of [u, v, c], c = 1 for copper. Return the count modulo MOD.
function evenCopperFrames(n, d, rods) {
  const sum = (weightedFrames(n, d, rods, 1) + weightedFrames(n, d, rods, MOD - 1)) % MOD;
  return mul(sum, (MOD + 1) / 2);
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const [n, m, d] = data;
const rods = [];
for (let i = 0; i < m; i++) rods.push(data.slice(3 + 3 * i, 6 + 3 * i));
console.log(evenCopperFrames(n, d, rods));
