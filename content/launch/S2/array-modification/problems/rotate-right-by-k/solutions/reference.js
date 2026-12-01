const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A new array: after k hours, the song from slot i is k slots further on (wrapping at the end).
function rotateRight(a, k) {
  const n = a.length;
  const b = new Array(n).fill(0);
  k = k % n;
  for (let i = 0; i < n; i++) {
    b[(i + k) % n] = a[i];
  }
  return b;
}

const n = Number(data[0]);
const k = Number(data[1]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[2 + i]));
const b = rotateRight(a, k);
process.stdout.write(b.join(" ") + "\n");
