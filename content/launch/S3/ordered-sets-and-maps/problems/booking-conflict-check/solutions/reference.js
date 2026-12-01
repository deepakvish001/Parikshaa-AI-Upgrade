// JavaScript has no TreeMap. starts and ends hold the accepted bookings sorted by start; they
// never overlap, so only the first booking starting at or after l and the one before it can
// clash with [l, r).
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const starts = [];
const ends = [];
function firstAtLeast(x) {
  let lo = 0;
  let hi = starts.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (starts[mid] < x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}
const out = [];
for (let j = 0; j < n; j++) {
  const l = Number(data[1 + 2 * j]);
  const r = Number(data[2 + 2 * j]);
  const i = firstAtLeast(l);
  const clash = (i < starts.length && starts[i] < r) || (i > 0 && ends[i - 1] > l);
  if (clash) out.push("REJECT");
  else {
    starts.splice(i, 0, l);
    ends.splice(i, 0, r);
    out.push("ACCEPT");
  }
}
process.stdout.write(out.join("\n") + "\n");
