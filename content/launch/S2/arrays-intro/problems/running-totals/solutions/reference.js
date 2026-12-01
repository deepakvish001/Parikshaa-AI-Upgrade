const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// r[i] = a[0] + ... + a[i]. Keep one running total and add one day at a time.
// Totals stay below 10^14, well inside the exact range of a JavaScript number.
function runningTotals(a) {
  const n = a.length;
  const r = new Array(n).fill(0);
  let total = 0;
  for (let i = 0; i < n; i++) {
    total += a[i];
    r[i] = total;
  }
  return r;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const r = runningTotals(a);
process.stdout.write(r.join(" ") + "\n");
