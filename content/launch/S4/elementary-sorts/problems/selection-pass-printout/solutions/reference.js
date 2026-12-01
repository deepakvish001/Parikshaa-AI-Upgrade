const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[1 + i]));
const lines = [];
// Pass i (0-based) puts the lightest jar of places i .. n - 1 at place i. n - 1 passes in all.
for (let i = 0; i < n - 1; i++) {
  let m = i;
  for (let j = i + 1; j < n; j++) {
    if (a[j] < a[m]) m = j; // strictly lighter: on a tie the leftmost lightest stays chosen
  }
  const t = a[i];
  a[i] = a[m];
  a[m] = t;
  lines.push(a.join(" "));
}
process.stdout.write(lines.join("\n") + "\n");
