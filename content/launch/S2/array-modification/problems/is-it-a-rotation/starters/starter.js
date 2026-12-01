const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return true if b is a rotated left by k: b[i] == a[(i + k) % n] for every i.
function matchesAt(a, b, k) {
  // TODO: your code here
  return false;
}

// Return the smallest k >= 0 with b = a rotated left by k, or -1 if there is none.
// Tip: try every k with matchesAt.
function findRotation(a, b) {
  // TODO: your code here
  return -1;
}

const t = Number(data[0]);
let pos = 1;
const out = [];
for (let test = 0; test < t; test++) {
  const n = Number(data[pos]);
  const a = [], b = [];
  for (let i = 0; i < n; i++) a.push(Number(data[pos + 1 + i]));
  for (let i = 0; i < n; i++) b.push(Number(data[pos + 1 + n + i]));
  pos += 1 + 2 * n;
  const k = findRotation(a, b);
  out.push(k === -1 ? "NO" : "YES " + k);
}
process.stdout.write(out.join("\n") + "\n");
