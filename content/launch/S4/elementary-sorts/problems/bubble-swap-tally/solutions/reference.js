const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[1 + i]));
// At most n(n-1)/2 = 1999000 swaps for n = 2000.
let swaps = 0;
let end = n - 1;
while (true) {
  let swapped = false;
  for (let j = 0; j < end; j++) {
    if (a[j] > a[j + 1]) {
      // strictly larger: equal neighbours stay where they are
      const t = a[j];
      a[j] = a[j + 1];
      a[j + 1] = t;
      swaps++;
      swapped = true;
    }
  }
  if (!swapped) break;
  end--;
}
process.stdout.write(swaps + "\n");
