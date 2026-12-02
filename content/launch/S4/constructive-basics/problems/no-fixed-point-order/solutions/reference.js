const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const t = Number(data[0]);
const out = [];
for (let c = 1; c <= t; c++) {
  const n = Number(data[c]);
  if (n === 1) {
    // The only copy is the student's own copy, so no plan exists.
    out.push("-1");
    continue;
  }
  // Shift by one: student i checks copy i + 1, and student n checks copy 1.
  const p = new Array(n);
  for (let i = 1; i <= n; i++) p[i - 1] = (i % n) + 1;
  out.push(p.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
