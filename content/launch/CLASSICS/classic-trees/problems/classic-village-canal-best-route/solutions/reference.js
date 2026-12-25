const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Arrays use places 1..n. Return the largest total of a route.
function bestRoute(val, lc, rc) {
  const n = val.length - 1;
  const down = new Int32Array(n + 1);
  let best = val[1];
  for (let v = n; v >= 1; v--) {
    const a = Math.max(down[lc[v]], 0);
    const b = Math.max(down[rc[v]], 0);
    down[v] = val[v] + Math.max(a, b);
    best = Math.max(best, val[v] + a + b);
  }
  return best;
}

const n = data[0];
const val = [0], lc = [0], rc = [0];
for (let i = 0; i < n; i++) {
  val.push(data[3 * i + 1]);
  lc.push(data[3 * i + 2]);
  rc.push(data[3 * i + 3]);
}
console.log(bestRoute(val, lc, rc));
