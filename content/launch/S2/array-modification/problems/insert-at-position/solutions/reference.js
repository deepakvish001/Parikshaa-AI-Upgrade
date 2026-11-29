const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// a has one free box at the end. Open a hole at box p - 1 by shifting from the END,
// so no value is overwritten before it has moved, then put x in the hole.
function insertAt(a, size, p, x) {
  const pos = p - 1;
  for (let i = size; i > pos; i--) {
    a[i] = a[i - 1];
  }
  a[pos] = x;
}

const n = Number(data[0]);
const a = new Array(n + 1).fill(0);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const p = Number(data[1 + n]);
const x = Number(data[2 + n]);
insertAt(a, n, p, x);
process.stdout.write(a.join(" ") + "\n");
