const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i], t[i], c[i] describe the road of place i, for i = 2..n. Return the least total, or -1.
function extraMinutes(n, parent, t, c) {
  const low = new Array(n + 1).fill(0);
  const high = new Array(n + 1).fill(Infinity);
  const at = new Array(n + 1).fill(0);
  const hasChild = new Uint8Array(n + 1);
  for (let i = n; i >= 1; i--) {
    if (!hasChild[i]) high[i] = 0;
    if (low[i] > high[i]) return -1;
    if (i > 1) {
      const p = parent[i];
      hasChild[p] = 1;
      low[p] = Math.max(low[p], low[i] + t[i]);
      high[p] = Math.min(high[p], high[i] + t[i] + c[i]);
    }
  }
  at[1] = low[1];
  let total = 0;
  for (let i = 2; i <= n; i++) {
    const p = parent[i];
    at[i] = Math.max(low[i], at[p] - t[i] - c[i]);
    total += at[p] - at[i] - t[i];
  }
  return total;
}

const n = data[0];
const parent = [0, 0], t = [0, 0], c = [0, 0];
for (let k = 1; k + 2 < data.length; k += 3) {
  parent.push(data[k]);
  t.push(data[k + 1]);
  c.push(data[k + 2]);
}
console.log(String(extraMinutes(n, parent, t, c)));
