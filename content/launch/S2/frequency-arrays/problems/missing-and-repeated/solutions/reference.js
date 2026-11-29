const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function repeatedAndMissing(a) {
  const n = a.length;
  // Values are 1..n, so we need n + 1 boxes: box n must exist. Box 0 stays unused.
  const cnt = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) cnt[a[i]]++;
  // The box with 2 is the repeated roll number, the box with 0 is the missing one.
  let repeated = 0, missing = 0;
  for (let v = 1; v <= n; v++) {
    if (cnt[v] === 2) repeated = v;
    else if (cnt[v] === 0) missing = v;
  }
  return { repeated: repeated, missing: missing };
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const r = repeatedAndMissing(a);
process.stdout.write(r.repeated + " " + r.missing + "\n");
