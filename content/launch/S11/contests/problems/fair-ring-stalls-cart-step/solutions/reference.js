const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function goodSteps(n, limit, m) {
  const primes = [];
  const divisors = [1];
  let rest = n;
  for (let p = 2; rest > 1; p++) {
    if (p * p > rest) p = rest;
    if (rest % p !== 0) continue;
    primes.push(p);
    const base = divisors.length;
    let power = 1;
    while (rest % p === 0) {
      rest /= p;
      power *= p;
      for (let i = 0; i < base; i++) divisors.push(divisors[i] * power);
    }
  }
  divisors.sort((a, b) => a - b);
  const exact = new Map(divisors.map((d) => [d, Math.floor(limit / d)]));
  for (const p of primes) {
    for (const d of divisors) {
      if ((n / d) % p === 0) exact.set(d, exact.get(d) - exact.get(d * p));  // viz: take
    }
  }
  let total = 0;
  for (const d of divisors) if (n / d >= m) total += exact.get(d);
  return total;
}

console.log(String(goodSteps(data[0], data[1], data[2])));
