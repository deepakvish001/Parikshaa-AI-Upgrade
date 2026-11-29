const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// a is the caller's array, so writing a[i] changes it. l and r are 1-based, both included.
function addRange(a, l, r, x) {
  for (let i = l - 1; i <= r - 1; i++) a[i] += x;
}

// Two answers in a small array [lo, hi]. Values stay below 2^53, so Number is exact.
function minAndMax(a) {
  let lo = a[0];
  let hi = a[0];
  for (const v of a) {
    if (v < lo) lo = v;
    if (v > hi) hi = v;
  }
  return [lo, hi];
}

const n = Number(data[0]), q = Number(data[1]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[2 + i]));
let pos = 2 + n;
for (let k = 0; k < q; k++) {
  addRange(a, Number(data[pos]), Number(data[pos + 1]), Number(data[pos + 2]));
  pos += 3;
}
const [lo, hi] = minAndMax(a);
process.stdout.write(a.join(" ") + "\n" + lo + " " + hi + "\n");
