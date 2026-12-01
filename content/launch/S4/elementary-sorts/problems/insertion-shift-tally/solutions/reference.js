const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[1 + i]));
// At most n(n-1)/2 = 4498500 shifts for n = 3000.
let shifts = 0;
for (let i = 1; i < n; i++) {
  const key = a[i];
  let j = i - 1;
  while (j >= 0 && a[j] > key) {
    // strictly larger: an equal stamp stays in front of the key
    a[j + 1] = a[j];
    shifts++;
    j--;
  }
  a[j + 1] = key;
}
process.stdout.write(shifts + "\n");
