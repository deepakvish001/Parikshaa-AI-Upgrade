const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const rows = new Array(n);
for (let i = 0; i < n; i++) {
  const date = data[1 + 2 * i];
  const code = data[2 + 2 * i];
  const key = Number(date.slice(6, 10)) * 10000 + Number(date.slice(3, 5)) * 100 + Number(date.slice(0, 2));
  rows[i] = { key, i, text: date + " " + code };
}
// Array.prototype.sort is stable in modern JavaScript, but the position is compared too, so the
// order does not depend on that.
rows.sort((a, b) => a.key - b.key || a.i - b.i);
process.stdout.write(rows.map((r) => r.text).join("\n") + "\n");
