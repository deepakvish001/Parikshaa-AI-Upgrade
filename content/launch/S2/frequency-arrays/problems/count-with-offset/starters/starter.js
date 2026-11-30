const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const OFFSET = 1000; // value x lives in box x + OFFSET

// Return an array cnt with 2001 boxes, where cnt[x + OFFSET] is how many times x appears.
function countWithOffset(a) {
  const cnt = new Array(2 * OFFSET + 1).fill(0);
  // TODO: your code here
  return cnt;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const cnt = countWithOffset(a);
const out = [];
// Box b holds the value b - OFFSET.
for (let b = 0; b < cnt.length; b++) {
  if (cnt[b] > 0) out.push(b - OFFSET + " " + cnt[b]);
}
process.stdout.write(out.join("\n") + "\n");
