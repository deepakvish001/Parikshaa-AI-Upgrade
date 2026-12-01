const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);   // 0-based: stone i is a[i], the shore stone is n - 1
function solve() {
  if (n === 1) return 0;
  // end: farthest stone with the current jumps; far: farthest stone with 1 more jump
  let jumps = 0, end = 0, far = 0;
  for (let i = 0; i < n - 1; i++) {
    far = Math.max(far, i + a[i]);
    if (i === end) {
      if (far <= i) return -1;
      jumps++;
      end = far;
      if (end >= n - 1) break;
    }
  }
  return jumps;
}
process.stdout.write(solve() + "\n");
