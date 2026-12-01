const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
const a = [];
for (let i = 0; i < n; i++) a.push(data.slice(1 + i * n, 1 + (i + 1) * n).map(Number));
// Step 1: transpose in place. Swap each pair above the diagonal (j > i) once.
for (let i = 0; i < n; i++) {
  for (let j = i + 1; j < n; j++) {
    const t = a[i][j];
    a[i][j] = a[j][i];
    a[j][i] = t;
  }
}
// Step 2: reverse every column = reverse the order of the rows.
a.reverse();
process.stdout.write(a.map((row) => row.join(" ")).join("\n") + "\n");
