const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Two answers in a small array: [bestK, bestDiff]. All sums stay below 2^53, so Number is exact.
function bestSplit(a) {
  let total = 0;
  for (const x of a) total += x;
  let left = 0;
  let bestK = 1;
  let bestDiff = 0;
  for (let k = 1; k < a.length; k++) {
    left += a[k - 1];
    const gap = Math.abs(left - (total - left));
    if (k === 1 || gap < bestDiff) {
      bestK = k;
      bestDiff = gap;
    }
  }
  return [bestK, bestDiff];
}

const n = Number(data[0]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[1 + i]));
const [bestK, bestDiff] = bestSplit(a);
process.stdout.write(bestK + " " + bestDiff + "\n");
