const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the total number of once-only marks over the clocks a = 0 .. m-1.
function leadTotal(m) {
  const primes = [];
  let rest = m;
  for (let p = 2; p * p <= rest; p += p === 2 ? 1 : 2) {
    if (rest % p !== 0) continue;
    let e = 0;
    while (rest % p === 0) {
      rest /= p;
      e++;
    }
    primes.push([p, e]);
  }
  if (rest > 1) primes.push([rest, 1]);
  let total = 0;
  for (let t = 0; t <= 40; t++) {
    let good = 1;
    for (const [p, e] of primes) {
      const power = p ** e;
      const units = power - power / p;
      good *= t === 0 ? units : units + power / p ** Math.floor((e + t - 1) / t);
    }
    total += m - good;
    if (good === m) break;
  }
  return total;
}

for (let i = 0; i < data[0]; i++) console.log(leadTotal(data[1 + i]));
