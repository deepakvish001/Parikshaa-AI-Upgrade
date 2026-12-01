const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const marks = data.slice(1, 1 + n);
// left[i] and right[i]: toffees child i needs because of each side
const left = new Int32Array(n).fill(1), right = new Int32Array(n).fill(1);
for (let i = 1; i < n; i++) left[i] = marks[i] > marks[i - 1] ? left[i - 1] + 1 : 1;
for (let i = n - 2; i >= 0; i--) right[i] = marks[i] > marks[i + 1] ? right[i + 1] + 1 : 1;
// the total stays below 2^53, so a plain Number holds it exactly
let total = 0;
for (let i = 0; i < n; i++) total += Math.max(left[i], right[i]);
process.stdout.write(total + "\n");
