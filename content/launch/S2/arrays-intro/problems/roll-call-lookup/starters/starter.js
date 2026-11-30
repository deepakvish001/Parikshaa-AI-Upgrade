const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the mark of roll number r. Rolls start at 1, boxes of a start at 0.
function markOf(a, r) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const q = Number(data[1 + n]);
const out = [];
for (let k = 0; k < q; k++) {
  const r = Number(data[2 + n + k]);
  out.push(String(markOf(a, r)));
}
process.stdout.write(out.join("\n") + "\n");
