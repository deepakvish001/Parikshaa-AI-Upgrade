const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countCogs(L, k, lo, hi) {
  const primes = [];
  let rest = L;
  for (let p = 2; p * p <= rest; p++) {
    if (rest % p) continue;
    primes.push(p);
    while (rest % p === 0) rest /= p;
  }
  if (rest > 1) primes.push(rest);
  const divs = [1];
  for (const p of primes) {
    const before = divs.length;
    for (let power = p; L % power === 0; power *= p)
      for (let i = 0; i < before; i++) divs.push(divs[i] * power);
  }
  divs.sort((a, b) => a - b);
  const exact = new Map(divs.map((d) => [d, Math.floor(hi / d) - Math.floor((lo - 1) / d)]));
  for (const p of primes)
    for (const d of divs)
      if (L % (d * p) === 0) exact.set(d, exact.get(d) - exact.get(d * p));
  const limit = Math.floor(L / k);
  let total = 0;
  for (const d of divs) if (d <= limit) total += exact.get(d);
  return total;
}

console.log(String(countCogs(data[0], data[1], data[2], data[3])));
