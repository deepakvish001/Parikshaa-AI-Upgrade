const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the fewest packets (at least one) whose total leaves r when divided by m, or -1.
function fewestPackets(n, m, r, a) {
  const far = n + 1;
  let best = new Int32Array(m).fill(far);
  for (const x of a) {
    const nxt = best.slice();
    nxt[x % m] = 1;
    for (let v = 0; v < m; v++) {
      const u = (v + (x % m)) % m;
      nxt[u] = Math.min(nxt[u], best[v] + 1);
    }
    best = nxt;
  }
  return best[r] < far ? best[r] : -1;
}

console.log(fewestPackets(data[0], data[1], data[2], data.slice(3)));
