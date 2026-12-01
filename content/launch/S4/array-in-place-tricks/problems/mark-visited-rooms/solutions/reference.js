const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// a[r] is the note in room r (1-based). Its sign marks a visited room.
const a = new Int32Array(n + 1);
for (let r = 1; r <= n; r++) a[r] = Number(data[r]);
let r = 1, count = 0;
while (a[r] > 0) {
  const cur = r;
  a[cur] = -a[cur]; // mark visited
  count++;
  r = Math.abs(a[cur]); // the note is negative now
}
process.stdout.write(count + " " + r + "\n");
