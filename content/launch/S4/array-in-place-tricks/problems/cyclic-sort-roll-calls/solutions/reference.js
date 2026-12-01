const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
// Desk i + 1 (index i) must end with roll i + 1, so roll r belongs at index r - 1.
let swaps = 0;
let i = 0;
while (i < n) {
  const r = a[i];
  if (r !== i + 1) {
    // Work out the target index first, then swap: the sheet r lands on its own desk for good.
    const j = r - 1;
    const tmp = a[i];
    a[i] = a[j];
    a[j] = tmp;
    swaps++;
  } else {
    i++;
  }
}
process.stdout.write(a.join(" ") + "\n" + swaps + "\n");
