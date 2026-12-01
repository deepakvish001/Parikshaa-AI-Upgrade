const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
// w = the slot where the next box must stand; r = the slot we are reading.
// Every slot from w to r - 1 is empty, so a[w] is 0 whenever w < r.
let w = 0;
let lifted = 0;
for (let r = 0; r < n; r++) {
  if (a[r] !== 0) {
    if (r !== w) {
      const t = a[w]; a[w] = a[r]; a[r] = t;
      lifted++;
    }
    w++;
  }
}
process.stdout.write(a.join(" ") + "\n" + lifted + "\n");
