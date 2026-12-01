const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const h = data.slice(1, 1 + n);   // h[0..n-1]: pole 1 is h[0]
// Every area is at most 2 * 10^5 * 10^9 = 2 * 10^14, below 2^53, so a plain Number holds it exactly.
let l = 0, r = n - 1, best = 0;
while (l < r) {
  const area = (r - l) * Math.min(h[l], h[r]);
  if (area > best) best = area;
  if (h[l] < h[r]) l++;
  else r--;
}
process.stdout.write(String(best) + "\n");
