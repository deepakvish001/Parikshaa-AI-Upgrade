const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Loop 1 adds every day. Loop 2 compares each day with the average without dividing:
// a[i] >= total / n is the same as a[i] * n >= total, and it needs no decimals.
// The biggest total is 5 * 10^13, below 2^53, so plain JavaScript numbers stay exact.
function countAtOrAbove(a) {
  const n = a.length;
  let total = 0;
  let count = 0;
  for (let i = 0; i < n; i++) total += a[i];
  for (let i = 0; i < n; i++) {
    if (a[i] * n >= total) count++;
  }
  return count;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
process.stdout.write(String(countAtOrAbove(a)) + "\n");
