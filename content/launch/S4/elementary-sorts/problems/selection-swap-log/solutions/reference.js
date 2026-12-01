const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[1 + i]));
const out = [];
let swaps = 0;
// Pass i + 1 (0-based i) puts the smallest of a[i..n-1] at index i. Printed positions are 1-based.
for (let i = 0; i < n - 1; i++) {
  let j = i;
  for (let k = i + 1; k < n; k++) {
    if (a[k] < a[j]) j = k; // strictly smaller: on equal values the first minimum stays
  }
  if (j === i) continue; // already in place: no swap, nothing to log
  const t = a[i];
  a[i] = a[j];
  a[j] = t;
  swaps++;
  out.push((i + 1) + " " + (j + 1));
}
out.push(String(swaps));
process.stdout.write(out.join("\n") + "\n");
