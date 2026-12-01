const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// a, b: clean lists of free slots [l, r): sorted, no overlap, no touch inside one list.
function commonSlots(a, b) {
  let i = 0;
  let j = 0;
  const res = [];
  while (i < a.length && j < b.length) {
    const lo = Math.max(a[i][0], b[j][0]);
    const hi = Math.min(a[i][1], b[j][1]);
    if (lo < hi) res.push([lo, hi]); // a real common slot; lo == hi would be empty
    // move past the slot that ends first
    if (a[i][1] < b[j][1]) i++;
    else j++;
  }
  return res;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]);
  const m = Number(data[pos++]);
  const a = [];
  const b = [];
  for (let i = 0; i < n; i++, pos += 2) a.push([Number(data[pos]), Number(data[pos + 1])]);
  for (let i = 0; i < m; i++, pos += 2) b.push([Number(data[pos]), Number(data[pos + 1])]);
  const res = commonSlots(a, b);
  out.push(String(res.length));
  for (const [lo, hi] of res) out.push(lo + " " + hi);
}
process.stdout.write(out.join("\n") + "\n");
