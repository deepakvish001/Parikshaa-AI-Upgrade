const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), x = Number(data[1]);
const a = new Float64Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
a.sort(); // a typed array sorts by number, not as text
// l is the cheapest snack still in play, r the costliest. The count stays under 2 * 10^10,
// far inside the exact range of a JavaScript number (2^53).
let l = 0, r = n - 1, count = 0;
while (l < r) {
  if (a[l] + a[r] <= x) {
    count += r - l; // a[l] fits with every price from l + 1 to r
    l++;
  } else {
    r--; // a[r] fits with nobody left
  }
}
process.stdout.write(count + "\n");
