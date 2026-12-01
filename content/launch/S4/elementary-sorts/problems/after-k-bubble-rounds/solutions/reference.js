const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), k = Number(data[1]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
for (let p = 1; p <= k; p++) {
  // After p - 1 passes the last p - 1 places are final, so this pass stops at index n - p.
  let swapped = false;
  for (let j = 0; j + 1 <= n - p; j++) {
    if (a[j] > a[j + 1]) {
      const t = a[j];
      a[j] = a[j + 1];
      a[j + 1] = t;
      swapped = true;
    }
  }
  if (!swapped) break; // sorted: the remaining passes would change nothing
}
process.stdout.write(a.join(" ") + "\n");
