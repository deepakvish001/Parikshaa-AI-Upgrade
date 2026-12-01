const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], t = data[1];
const w = data.slice(2, 2 + n);
// Sums up to 4 * 10^9 and counts up to about 4 * 10^10 are exact in a Number.
// pairs: pair sum -> how many pairs i < j < k have it, for the current third index k
const pairs = new Map();
let total = 0;
for (let k = 2; k + 1 < n; k++) {
  const j = k - 1;
  for (let i = 0; i < j; i++) {
    const s = w[i] + w[j];
    pairs.set(s, (pairs.get(s) || 0) + 1);
  }
  for (let l = k + 1; l < n; l++) {
    const ways = pairs.get(t - w[k] - w[l]);
    if (ways) total += ways;
  }
}
process.stdout.write(total + "\n");
