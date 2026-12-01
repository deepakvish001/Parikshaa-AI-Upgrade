// JavaScript has no deque, and arr.shift() can move every element. So the calls stay in an
// array and head points at the oldest call still in the window. Values up to 2 * 10^9 are
// exact as plain numbers.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const w = Number(data[1]);
const q = new Array(n);
let head = 0;
const out = new Array(n);
for (let i = 0; i < n; i++) {
  const t = Number(data[2 + i]);
  q[i] = t;
  const low = t - w + 1;
  while (q[head] < low) head++;
  out[i] = i - head + 1;
}
process.stdout.write(out.join("\n") + "\n");
