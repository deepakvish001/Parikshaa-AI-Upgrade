const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A fresh counter for every call, so every test case starts from 0.
function countPassing(a, p) {
  let count = 0;
  for (let i = 0; i < a.length; i++) {
    if (a[i] >= p) count++;
  }
  return count;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let c = 0; c < t; c++) {
  const n = Number(data[pos++]);
  const p = Number(data[pos++]);
  const a = new Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(data[pos++]);
  out.push(String(countPassing(a, p)));
}
process.stdout.write(out.join("\n") + "\n");
