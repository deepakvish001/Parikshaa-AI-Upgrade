// Sort as numbers (the default sort compares strings and puts 100 before 20), keep a value only
// when it differs from the one before it, then a binary search per query.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const q = data[1];
const a = Int32Array.from(data.slice(2, 2 + n)).sort();
const vals = [];
for (let i = 0; i < n; i++) {
  if (vals.length === 0 || vals[vals.length - 1] !== a[i]) vals.push(a[i]);
}
const out = [String(vals.length), vals.join(" ")];
for (let j = 0; j < q; j++) {
  const x = data[2 + n + j];
  let lo = 0;
  let hi = vals.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (vals[mid] < x) lo = mid + 1;
    else hi = mid;
  }
  out.push(lo < vals.length && vals[lo] === x ? String(lo + 1) : "ABSENT");
}
process.stdout.write(out.join("\n") + "\n");
