const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Only codes from lo to hi matter, so boxes 0 .. hi are enough: hi + 1 boxes.
function rarestInRange(a, lo, hi) {
  const cnt = new Int32Array(hi + 1);
  for (const x of a) if (x <= hi) cnt[x]++;
  // Walk the shelf from lo to hi. Skip empty boxes: a code with count 0 was never issued.
  let best = -1;
  for (let v = lo; v <= hi; v++) {
    if (cnt[v] > 0 && (best === -1 || cnt[v] < cnt[best])) best = v;
  }
  return best;
}

const n = Number(data[0]);
const lo = Number(data[1]);
const hi = Number(data[2]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[3 + i]);
process.stdout.write(rarestInRange(a, lo, hi) + "\n");
