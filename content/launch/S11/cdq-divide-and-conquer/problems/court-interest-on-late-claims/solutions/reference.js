const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// entries: array of [kind, a, b, c]. Return the answers to the kind 2 entries, in order.
function interestDue(e) {
  const n = e.length, top = 100000;
  const sumW = new Float64Array(top + 1), sumWD = new Float64Array(top + 1);
  const got = new Float64Array(n);
  const order = new Int32Array(n), merged = new Int32Array(n), used = new Int32Array(n);
  const day = Int32Array.from(e, (x) => x[1]);
  for (let i = 0; i < n; i++) order[i] = i;
  for (let width = 1; width < n; width *= 2) {
    for (let lo = 0; lo + width < n; lo += 2 * width) {
      const mid = lo + width, hi = Math.min(lo + 2 * width, n);
      let i = lo, out = lo, usedCount = 0;
      for (let q = mid; q < hi; q++) {
        const j = order[q];
        while (i < mid && day[order[i]] <= day[j]) {
          const x = e[order[i]];
          merged[out++] = order[i++];
          if (x[0] !== 1) continue;
          used[usedCount++] = x[2];
          for (let k = x[2]; k <= top; k += k & -k) {
            sumW[k] += x[3];
            sumWD[k] += x[3] * x[1];
          }
        }
        merged[out++] = j;
        if (e[j][0] !== 2) continue;
        let a = 0, b = 0;
        for (let k = e[j][3]; k > 0; k &= k - 1) { a += sumW[k]; b += sumWD[k]; }
        for (let k = e[j][2] - 1; k > 0; k &= k - 1) { a -= sumW[k]; b -= sumWD[k]; }
        got[j] += day[j] * a - b;
      }
      for (let t = 0; t < usedCount; t++)
        for (let k = used[t]; k <= top && sumW[k]; k += k & -k) { sumW[k] = 0; sumWD[k] = 0; }
      while (i < mid) merged[out++] = order[i++];
      for (let t = lo; t < hi; t++) order[t] = merged[t];
    }
  }
  const res = [];
  for (let i = 0; i < n; i++)
    if (e[i][0] === 2) res.push(got[i]);
  return res;
}

const q = data[0];
const entries = [];
for (let i = 0; i < q; i++) entries.push(data.slice(1 + 4 * i, 5 + 4 * i));
console.log(interestDue(entries).join("\n"));
