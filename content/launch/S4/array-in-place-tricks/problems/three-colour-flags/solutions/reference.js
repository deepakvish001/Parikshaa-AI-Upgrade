const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
// 0-based: a[0..low-1] are 0s, a[low..mid-1] are 1s, a[high+1..n-1] are 2s.
let low = 0, mid = 0, high = n - 1;
let swaps = 0; // only swaps where the 2 flags have different colours
while (mid <= high) {
  if (a[mid] === 0) {
    if (a[low] !== a[mid]) {
      const t = a[low]; a[low] = a[mid]; a[mid] = t;
      swaps++;
    }
    low++;
    mid++;
  } else if (a[mid] === 1) {
    mid++;
  } else {
    if (a[mid] !== a[high]) {
      const t = a[mid]; a[mid] = a[high]; a[high] = t;
      swaps++;
    }
    high--; // mid stays: the flag from high is not looked at yet
  }
}
process.stdout.write(a.join(" ") + "\n" + swaps + "\n");
