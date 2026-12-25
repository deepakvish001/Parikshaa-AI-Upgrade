const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Zeros at the end of a[0] * a[1] * ... written in base b.
function endingZeros(a, b) {
  const primes = [];
  for (let d = 2; d * d <= b; d++) {
    let e = 0;
    while (b % d === 0) {
      b /= d;
      e++;
    }
    if (e) primes.push([d, e]);
  }
  if (b > 1) primes.push([b, 1]);
  let best = Infinity;
  for (const [p, e] of primes) {
    let total = 0;
    for (let x of a) {
      while (x % p === 0) {
        x /= p;
        total++;
      }
    }
    best = Math.min(best, Math.floor(total / e));
  }
  return best;
}

console.log(endingZeros(data.slice(2), data[1]));
