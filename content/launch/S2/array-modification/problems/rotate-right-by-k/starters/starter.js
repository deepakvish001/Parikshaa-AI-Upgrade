const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return a new array: the playlist after k hours (rotate a right by k).
// Do not change a. k can be much bigger than a.length.
function rotateRight(a, k) {
  const n = a.length;
  const b = new Array(n).fill(0);
  // TODO: your code here
  return b;
}

const n = Number(data[0]);
const k = Number(data[1]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[2 + i]));
const b = rotateRight(a, k);
process.stdout.write(b.join(" ") + "\n");
