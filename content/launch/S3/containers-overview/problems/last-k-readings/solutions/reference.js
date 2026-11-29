// The largest sum is 10^14, below 2^53, so a Number holds it exactly.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const k = Number(data[1]);
// A JavaScript array has push but its shift() is O(k). So the window is the slice
// readings[head .. i] of one array, and head moves right instead of items being removed.
const readings = new Array(n);
let head = 0;
let total = 0;
const out = new Array(n);
for (let i = 0; i < n; i++) {
  const x = Number(data[2 + i]);
  readings[i] = x;
  total += x;
  if (i - head + 1 > k) {
    total -= readings[head];
    head++;
  }
  out[i] = total;
}
process.stdout.write(out.join("\n") + "\n");
