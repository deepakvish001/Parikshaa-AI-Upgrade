const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The count array needs one box per value from 0 to the largest value: top + 1 boxes.
function valuesSeenK(a, k) {
  let top = 0;
  for (const x of a) if (x > top) top = x;
  const cnt = new Int32Array(top + 1);
  for (const x of a) cnt[x]++;
  // Walk the boxes from small to large, so the answer comes out in increasing order.
  const found = [];
  for (let v = 0; v <= top; v++) if (cnt[v] === k) found.push(v);
  return found;
}

const n = Number(data[0]);
const k = Number(data[1]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
const found = valuesSeenK(a, k);
process.stdout.write((found.length === 0 ? "NONE" : found.join(" ")) + "\n");
