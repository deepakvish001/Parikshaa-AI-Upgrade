const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const M = 1000000007;
const times = (a, b) => (((a * (b >>> 16)) % M) * 65536 + a * (b & 65535)) % M;

function lucas(m) {
  let a = 0;
  let b = 1;
  for (const bit of m.toString(2)) {
    const c = times(a, (2 * b - a + M) % M);
    const d = (times(a, a) + times(b, b)) % M;
    a = c;
    b = d;
    if (bit === "1") {
      a = d;
      b = (c + d) % M;
    }
  }
  return (2 * b - a + M) % M;
}
// Return the number of safe shows that are not dull, modulo M.
function countShows(n) {
  const primes = [];
  let rest = n;
  for (let p = 2; p * p <= rest; p++) {
    if (rest % p === 0) {
      primes.push(p);
      while (rest % p === 0) rest /= p;
    }
  }
  if (rest > 1) primes.push(rest);
  const blocks = [[1, 1]];
  for (const q of primes) {
    const have = blocks.length;
    for (let i = 0; i < have; i++) blocks.push([blocks[i][0] * q, -blocks[i][1]]);
  }
  let total = 0;
  for (const [d, s] of blocks) total = (total + s * lucas(n / d) + M) % M;
  let inverse = 1;
  let base = n % M;
  for (let e = M - 2; e > 0; e = Math.floor(e / 2)) {
    if (e % 2 === 1) inverse = times(inverse, base);
    base = times(base, base);
  }
  return times(total, inverse);
}

for (let i = 1; i <= data[0]; i++) console.log(countShows(data[i]));
