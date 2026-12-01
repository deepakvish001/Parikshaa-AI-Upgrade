const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the first index j >= i with a[j] > a[j + 1], or -1 if there is none. Use recursion, no loop.
// Base case: i + 1 >= a.length (no pair left). Equal neighbours are fine.
function firstDrop(a, i) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
let pos = 1;
const out = [];
for (let k = 0; k < t; k++) {
  const n = Number(data[pos]);
  const a = [];
  for (let i = 0; i < n; i++) a.push(Number(data[pos + 1 + i]));
  pos += 1 + n;
  const d = firstDrop(a, 0);
  out.push(d === -1 ? "SORTED" : String(d));
}
process.stdout.write(out.join("\n") + "\n");
