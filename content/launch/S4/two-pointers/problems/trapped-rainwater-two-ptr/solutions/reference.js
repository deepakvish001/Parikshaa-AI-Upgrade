const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const h = data.slice(1, 1 + n);   // h[0..n-1]: column 1 is h[0]
// The total is at most 2 * 10^5 * 10^9 = 2 * 10^14, below 2^53, so a plain Number holds it exactly.
let l = 0, r = n - 1, leftMax = 0, rightMax = 0, water = 0;
while (l < r) {
  if (h[l] < h[r]) {
    leftMax = Math.max(leftMax, h[l]);
    water += leftMax - h[l];
    l++;
  } else {
    rightMax = Math.max(rightMax, h[r]);
    water += rightMax - h[r];
    r--;
  }
}
process.stdout.write(String(water) + "\n");
