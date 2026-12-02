const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]), k = Number(data[pos++]);
  const a = new Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(data[pos++]);
  // Positions with the same remainder mod k form 1 group: sort every group in place.
  for (let r = 0; r < k; r++) {
    const group = [];
    for (let i = r; i < n; i += k) group.push(a[i]);
    group.sort((x, y) => x - y); // numbers, not text: the default sort compares strings
    for (let i = r, j = 0; i < n; i += k, j++) a[i] = group[j];
  }
  let ok = true;
  for (let i = 0; i + 1 < n; i++) {
    if (a[i] > a[i + 1]) {
      ok = false;
      break;
    }
  }
  out.push(ok ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
