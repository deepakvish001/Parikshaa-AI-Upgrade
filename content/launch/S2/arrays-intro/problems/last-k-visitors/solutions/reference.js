const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The last k boxes are a[n - k], a[n - k + 1], ..., a[n - 1]. Copy them in this order.
function lastK(a, k) {
  const n = a.length;
  const r = new Array(k).fill(0);
  for (let j = 0; j < k; j++) {
    r[j] = a[n - k + j];
  }
  return r;
}

const n = Number(data[0]), k = Number(data[1]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
const r = lastK(a, k);
process.stdout.write(r.join(" ") + "\n");
