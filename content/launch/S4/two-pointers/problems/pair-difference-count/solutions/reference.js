const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const h = Float64Array.from(data.slice(2, 2 + n)).sort();
// runs of equal heights: vals[t] is a height, cnts[t] how many students have it
const vals = [], cnts = [];
for (const x of h) {
  if (vals.length > 0 && vals[vals.length - 1] === x) cnts[cnts.length - 1]++;
  else { vals.push(x); cnts.push(1); }
}
const m = vals.length;
// The count reaches about 2 * 10^10, far below 2^53, so a plain Number holds it exactly.
let ans = 0;
if (k === 0) {
  for (const c of cnts) ans += c * (c - 1) / 2;
} else {
  let j = 0;
  for (let i = 0; i < m; i++) {
    const want = vals[i] + k;
    while (j < m && vals[j] < want) j++;
    if (j < m && vals[j] === want) ans += cnts[i] * cnts[j];
  }
}
process.stdout.write(ans + "\n");
