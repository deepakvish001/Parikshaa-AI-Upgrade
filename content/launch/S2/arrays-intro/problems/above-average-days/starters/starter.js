const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return how many days have a value at or above the average of all days.
// Tip: avoid decimals; a[i] >= total / n is the same as a[i] * n >= total.
function countAtOrAbove(a) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
process.stdout.write(String(countAtOrAbove(a)) + "\n");
