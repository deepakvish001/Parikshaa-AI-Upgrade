const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// corridor i joins a[i] and b[i]. Element r - 1 of the result is the sorted list of room r.
function signboards(n, a, b) {
  const near = Array.from({ length: n }, () => []);
  for (let i = 0; i < a.length; i++) {
    near[a[i] - 1].push(b[i]);
    near[b[i] - 1].push(a[i]);
  }
  for (const rooms of near) rooms.sort((x, y) => x - y);
  return near;
}

const n = data[0], m = data[1];
const a = [], b = [];
for (let i = 0; i < m; i++) {
  a.push(data[2 + 2 * i]);
  b.push(data[3 + 2 * i]);
}
console.log(signboards(n, a, b).map((r) => [r.length, ...r].join(" ")).join("\n"));
