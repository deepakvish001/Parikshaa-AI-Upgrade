const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i] is the office above office i, for i = 2..n; a[i] is its bags. Index 0 is not used.
function winningMoves(k, p, a) {
  const n = a.length - 1;
  const size = k + 1;
  const odd = new Uint8Array(n + 1);
  let total = 0;
  for (let v = 2; v <= n; v++) {
    odd[v] = 1 - odd[p[v]];
    if (odd[v]) total ^= a[v] % size;
  }
  if (total === 0) return 0;
  let count = 0;
  for (let v = 2; v <= n; v++) {
    const u = odd[v] ? v : p[v];
    const now = a[u] % size;
    const want = (now ^ total) >>> 0;
    if (want < size) {
      const t = ((odd[v] ? now - want : want - now) + size) % size;
      if (t >= 1 && t <= a[v]) count++;
    }
  }
  return count;
}

const n = data[0];
const p = [0, 0, ...data.slice(2, n + 1)];
const a = [0, ...data.slice(n + 1)];
console.log(winningMoves(data[1], p, a));
