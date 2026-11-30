const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The count array needs one box per value from 0 to the largest value: top + 1 boxes.
function uniqueCounts(a) {
  let top = 0;
  for (const x of a) if (x > top) top = x;
  const cnt = new Int32Array(top + 1);
  for (const x of a) cnt[x]++;
  // Walk every box from 0 to top, the last box too.
  let distinct = 0, once = 0;
  for (let v = 0; v <= top; v++) {
    if (cnt[v] > 0) distinct++;
    if (cnt[v] === 1) once++;
  }
  return { distinct: distinct, once: once };
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const r = uniqueCounts(a);
process.stdout.write(r.distinct + " " + r.once + "\n");
