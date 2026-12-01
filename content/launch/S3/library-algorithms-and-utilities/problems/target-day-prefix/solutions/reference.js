// The grand total is at most 2 * 10^14, below 2^53, so plain numbers add up exactly.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const q = data[1];
const pre = new Float64Array(n);
let run = 0;
for (let i = 0; i < n; i++) {
  run += data[2 + i];
  pre[i] = run;
}
const out = [];
for (let j = 0; j < q; j++) {
  const t = data[2 + n + j];
  let lo = 0;
  let hi = n;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (pre[mid] < t) lo = mid + 1;
    else hi = mid;
  }
  out.push(lo < n ? String(lo + 1) : "NEVER");
}
process.stdout.write(out.join("\n") + "\n");
