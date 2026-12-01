const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  // A typed array sorts numbers by value; a plain array's sort() would compare strings.
  const h = new Int32Array(2 * n);
  for (let i = 0; i < 2 * n; i++) h[i] = Number(data[pos++]);
  h.sort();
  let best = 0;
  for (let i = 0; i < 2 * n; i += 2) best = Math.max(best, h[i + 1] - h[i]);
  out.push(String(best));
}
process.stdout.write(out.join("\n") + "\n");
