const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return a new array with the last k values of a, in their original order.
function lastK(a, k) {
  const n = a.length;
  const r = new Array(k).fill(0);
  // TODO: your code here
  return r;
}

const n = Number(data[0]), k = Number(data[1]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
const r = lastK(a, k);
process.stdout.write(r.join(" ") + "\n");
