const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// queries[i] is [n, r, b]. Return the zero counts.
function endingZeros(queries) {
  const powerInFactorial = (x, p) => {
    let total = 0;
    while (x > 0) {
      x = Math.floor(x / p);
      total += x;
    }
    return total;
  };
  return queries.map(([n, r, b]) => {
    let best = -1;
    let rest = b;
    for (let p = 2; rest > 1; p++) {
      if (p * p > rest) p = rest;
      if (rest % p !== 0) continue;
      let a = 0;
      while (rest % p === 0) {
        rest /= p;
        a++;
      }
      const e = powerInFactorial(n, p) - powerInFactorial(r, p) - powerInFactorial(n - r, p);
      const z = Math.floor(e / a);
      best = best < 0 ? z : Math.min(best, z);
    }
    return best;
  });
}

const queries = [];
for (let i = 0; i < data[0]; i++) queries.push(data.slice(1 + 3 * i, 4 + 3 * i));
console.log(endingZeros(queries).join("\n"));
