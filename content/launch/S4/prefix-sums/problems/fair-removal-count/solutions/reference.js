const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
// Sums reach 8 * 10^13, below 2^53, so plain numbers stay exact.
const odd = new Array(n + 1).fill(0), even = new Array(n + 1).fill(0);
for (let i = 1; i <= n; i++) {
  const x = Number(data[i]);
  odd[i] = odd[i - 1] + (i % 2 === 1 ? x : 0);
  even[i] = even[i - 1] + (i % 2 === 0 ? x : 0);
}
let count = 0;
for (let i = 1; i <= n; i++) {
  // Boxes after i move 1 place left, so their odd and even swap.
  const newOdd = odd[i - 1] + (even[n] - even[i]);
  const newEven = even[i - 1] + (odd[n] - odd[i]);
  if (newOdd === newEven) count++;
}
process.stdout.write(count + "\n");
