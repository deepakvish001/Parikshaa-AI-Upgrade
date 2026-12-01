const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], d = data[1];
const x = Float64Array.from(data.slice(2, 2 + n)).sort();
const h = Math.floor(n / 2);
// i: next unpaired stall of the left half; j: the right half, in order
let i = 0;
for (let j = n - h; j < n; j++) {
  if (i < h && x[j] - x[i] >= d) i++;
}
process.stdout.write(i + "\n");
