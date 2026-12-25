const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[v] is the parent of stone v (v >= 2); a[1..n] are the diyas. Return the number of winning moves.
function countWinningMoves(n, d, p, a) {
  const depth = new Int32Array(n + 1);
  const head = new Int32Array(n + 1);
  const nxt = new Int32Array(n + 1);
  const path = new Int32Array(n + 1);
  const odd = (v) => Math.floor(depth[v] / d) % 2 === 1;
  let total = 0;
  for (let v = 2; v <= n; v++) {
    nxt[v] = head[p[v]];
    head[p[v]] = v;
    depth[v] = depth[p[v]] + 1;
    if (odd(v)) total ^= a[v];
  }
  if (total === 0) return 0;
  const stack = [1];
  let cnt = 0;
  while (stack.length) {
    const v = stack.pop();
    path[depth[v]] = v;
    for (let c = head[v]; c; c = nxt[c]) stack.push(c);
    if (odd(v)) {
      if ((a[v] ^ total) < a[v]) cnt++;
    } else if (depth[v] >= d) {
      const u = path[depth[v] - d];
      const need = (a[u] ^ total) - a[u];
      if (need > 0 && need <= a[v]) cnt++;
    }
  }
  return cnt;
}

const n = data[0];
const p = [0, 0, ...data.slice(2, n + 1)];
const a = [0, ...data.slice(n + 1)];
console.log(countWinningMoves(n, data[1], p, a));
