const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestLadles(n, a) {
  const common = (x, y) => {
    while (y !== 0) {
      const t = x % y;
      x = y;
      y = t;
    }
    return x;
  };
  const primes = [];
  let x = a[0];
  for (let p = 2; p * p <= x; p++) {
    let e = 0;
    while (x % p === 0) {
      x /= p;
      e++;
    }
    if (e > 0) primes.push([p, e]);
  }
  if (x > 1) primes.push([x, 1]);
  let best = 0;
  for (const y of a) best = common(best, y);
  // [g, gcd of the jars that g does not divide; 0 when there are none]
  const choices = [[1, 0]];
  for (const [p, e] of primes) {
    const low = new Array(e + 1).fill(0);
    for (const y of a) {
      let t = 0, rest = y;
      while (t < e && rest % p === 0) {
        rest /= p;
        t++;
      }
      low[t] = common(low[t], y);
    }
    const old = choices.length;
    let power = 1, away = 0;
    for (let t = 0; t < e; t++) {
      power *= p;
      away = common(away, low[t]);
      for (let i = 0; i < old; i++) choices.push([choices[i][0] * power, common(choices[i][1], away)]);
    }
  }
  for (const [g, h] of choices) if (h > 0) best = Math.max(best, Math.min(g, h));
  return best;
}

console.log(String(bestLadles(data[0], data.slice(1, data[0] + 1))));
