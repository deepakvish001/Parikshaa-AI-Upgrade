const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
// The answer is at most about 2 * 10^10 and every room is below 2 * 10^9: plain Numbers are exact.
const a = new Float64Array(n);
for (let i = 0; i < n; i++) a[i] = data[1 + i];
a.sort();   // a typed array sorts by number value, smallest first
let need = 0, moves = 0;
for (let i = 0; i < n; i++) {
  const target = Math.max(a[i], need);
  moves += target - a[i];
  need = target + 1;
}
process.stdout.write(moves + "\n");
