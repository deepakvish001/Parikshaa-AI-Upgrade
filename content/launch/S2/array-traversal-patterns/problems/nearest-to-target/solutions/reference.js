const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Start from box 0. A value wins if its gap to t is smaller, or the gap is equal and the value is smaller.
// A gap stays below 2^53, so a normal Number is exact.
function nearestToTarget(a, t) {
  let best = a[0];
  let bestGap = a[0] - t;
  if (bestGap < 0) bestGap = -bestGap;
  for (let i = 1; i < a.length; i++) {
    let gap = a[i] - t;
    if (gap < 0) gap = -gap;
    if (gap < bestGap || (gap === bestGap && a[i] < best)) {
      best = a[i];
      bestGap = gap;
    }
  }
  return best;
}

const n = Number(data[0]);
const t = Number(data[1]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
process.stdout.write(String(nearestToTarget(a, t)) + "\n");
