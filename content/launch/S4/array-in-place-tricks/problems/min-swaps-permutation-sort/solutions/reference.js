const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const p = new Int32Array(n);   // p[i]: token of the passenger at position i + 1
for (let i = 0; i < n; i++) p[i] = data[1 + i];
// A negative p[i] means "this passenger is already in a cycle we walked" (the sign is the mark).
let cycles = 0;
for (let i = 0; i < n; i++) {
  if (p[i] < 0) continue;
  let j = i;
  while (p[j] > 0) {
    const nxt = p[j] - 1;   // the 0-based position where this passenger belongs
    p[j] = -p[j];
    j = nxt;
  }
  cycles++;
}
process.stdout.write(String(n - cycles) + "\n");
