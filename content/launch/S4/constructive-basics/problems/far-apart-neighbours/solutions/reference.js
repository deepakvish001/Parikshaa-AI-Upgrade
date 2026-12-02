const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const t = Number(data[0]);
const out = [];
for (let c = 1; c <= t; c++) {
  const n = Number(data[c]);
  if (n === 2 || n === 3) {
    // Roll number 2 has a neighbour, and every other roll number (1 or 3) is next to 2.
    out.push("-1");
    continue;
  }
  // All even roll numbers in order, then all odd ones.
  const p = [];
  for (let v = 2; v <= n; v += 2) p.push(v);
  for (let v = 1; v <= n; v += 2) p.push(v);
  out.push(p.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
