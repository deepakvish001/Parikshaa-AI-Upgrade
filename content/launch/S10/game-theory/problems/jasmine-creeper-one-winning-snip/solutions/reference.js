const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[v] is the parent of joint v (v >= 2). Return [count, smallest joint].
function winningSnips(n, p) {
  const g = new Int32Array(n + 1);
  const want = new Int32Array(n + 1).fill(-1);
  for (let v = n; v >= 2; v--) g[p[v]] ^= g[v] + 1;
  want[1] = g[1] ? 0 : -1;
  let cnt = 0;
  let first = 0;
  for (let v = 2; v <= n; v++) {
    const u = p[v];
    if (want[u] < 0) continue;
    const branch = g[u] ^ (g[v] + 1) ^ want[u];
    if (branch === 0) {
      cnt++;
      if (!first) first = v;
    }
    want[v] = branch - 1;
  }
  return [cnt, first];
}

console.log(winningSnips(data[0], [0, 0, ...data.slice(1)]).join(" "));
