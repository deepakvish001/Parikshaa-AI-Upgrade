const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A real box of a has an index from 0 to a.length - 1. Check both ends.
function isValidIndex(a, k) {
  const n = a.length;
  return k >= 0 && k < n;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const q = Number(data[1 + n]);
const out = [];
for (let t = 0; t < q; t++) {
  const k = Number(data[2 + n + t]);
  if (isValidIndex(a, k)) out.push(String(a[k]));
  else out.push("INVALID");
}
process.stdout.write(out.join("\n") + "\n");
