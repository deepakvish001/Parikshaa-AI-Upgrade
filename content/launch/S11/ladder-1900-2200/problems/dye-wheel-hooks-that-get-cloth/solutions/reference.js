const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function common(a, b) {
  while (b !== 0) [a, b] = [b, a % b];
  return a;
}

// Return the number of hooks of a wheel of size m that get at least one cloth.
function usedHooks(m, steps) {
  const primes = [];
  let rest = m;
  for (let d = 2; d * d <= rest; d++) {
    if (rest % d !== 0) continue;
    primes.push(d);
    while (rest % d === 0) rest /= d;
  }
  if (rest > 1) primes.push(rest);
  let divisors = [1];
  for (const p of primes) {
    let layer = divisors;
    while (layer.length) {
      layer = layer.map((x) => x * p).filter((x) => m % x === 0);
      divisors = divisors.concat(layer);
    }
  }
  divisors.sort((a, b) => a - b);
  const marked = new Set(steps.map((s) => common(s, m)));
  let total = 0;
  for (const g of divisors) {
    if (!marked.has(g) && primes.some((p) => g % p === 0 && marked.has(g / p))) marked.add(g);
    if (!marked.has(g)) continue;
    let size = m / g;
    for (const p of primes) if (size % p === 0) size -= size / p;
    total += size;
  }
  return total;
}

console.log(String(usedHooks(data[0], data.slice(2))));
