const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Roll numbers start at 1, boxes start at 0, so roll r lives in box r - 1.
function markOf(a, r) {
  return a[r - 1];
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const q = Number(data[1 + n]);
const out = [];
let pos = 2 + n;
for (let k = 0; k < q; k++) {
  const r = Number(data[pos]);
  pos += 1;
  out.push(String(markOf(a, r)));
}
process.stdout.write(out.join("\n") + "\n");
