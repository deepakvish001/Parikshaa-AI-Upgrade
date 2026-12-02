const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
// Every total is at most 2 * 10^10, far below 2^53, so plain Numbers hold them exactly.
const w = [], t = [];   // dish i is bit i of a mask
for (let i = 0; i < n; i++) {
  w.push(data[pos++]);
  t.push(data[pos++]);
}
const full = 1 << n;
const wsum = new Float64Array(full), tsum = new Float64Array(full);
for (let mask = 1; mask < full; mask++) {
  const low = mask & -mask;
  const i = 31 - Math.clz32(low);
  const rest = mask ^ low;
  wsum[mask] = wsum[rest] + w[i];
  tsum[mask] = tsum[rest] + t[i];
}
const order = new Int32Array(full);
for (let m = 0; m < full; m++) order[m] = m;
order.sort((a, b) => wsum[a] - wsum[b]);
const ws = [0], bs = [0];   // the empty pack first
for (let j = 0; j < full; j++) {
  const m = order[j];
  if (tsum[m] > bs[bs.length - 1]) {
    ws.push(wsum[m]);
    bs.push(tsum[m]);
  }
}
const out = [];
for (let qi = 0; qi < q; qi++) {
  const cap = data[pos++];
  let lo = 0, hi = ws.length - 1, k = 0;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (ws[mid] <= cap) {
      k = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  out.push(bs[k]);
}
process.stdout.write(out.join("\n") + "\n");
