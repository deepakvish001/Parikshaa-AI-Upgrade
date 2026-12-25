const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// price[1..k], rock[1..n-1]; index 0 is not used
function leastLining(n, k, price, rock) {
  const primes = [];
  const crossed = new Uint8Array(k + 1);
  for (let p = 2; p <= k; p++) {
    if (crossed[p]) continue;
    primes.push(p);
    for (let q = p * p; q <= k; q += p) crossed[q] = 1;
  }
  const best = new Array(k + 1);
  for (let size = k; size >= 1; size--) {
    const parts = Math.floor(n / size);
    const row = new Float64Array(parts + 1).fill(Infinity);
    for (const p of primes) {
      if (p * size > k) break;
      const from = best[p * size];
      for (let t = 1; t * p <= parts; t++) if (from[t] < row[t * p]) row[t * p] = from[t];
    }
    row[1] = Math.min(row[1], price[size]);
    for (let t = 2; t <= parts; t++) {
      const now = price[size] + rock[n - (t - 1) * size] + row[t - 1];
      if (now < row[t]) row[t] = now;
    }
    best[size] = row;
  }
  return best[1][n];
}

const [n, k] = data;
const price = [0, ...data.slice(2, 2 + k)];
const rock = [0, ...data.slice(2 + k)];
console.log(String(leastLining(n, k, price, rock)));
