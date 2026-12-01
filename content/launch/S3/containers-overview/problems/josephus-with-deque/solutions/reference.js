// JavaScript has no built-in deque. shift() on an array is O(n), so we keep the circle in an
// array that only grows at the back and a head index for the front: a queue by hand.
const [n, k] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const ring = new Int32Array(n + n * k + 1);
let head = 0;
let tail = 0;
for (let i = 1; i <= n; i++) ring[tail++] = i;
const out = [];
while (tail > head) {
  for (let c = 1; c < k; c++) ring[tail++] = ring[head++];
  out.push(ring[head++]);
}
process.stdout.write(out.join(" ") + "\n");
