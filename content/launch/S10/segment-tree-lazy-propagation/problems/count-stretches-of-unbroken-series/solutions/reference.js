const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// series has n numbers. Return how many stretches are complete lots.
function countLots(n, series) {
  const low = new Float64Array(4 * n);
  const add = new Float64Array(4 * n);
  const ways = new Int32Array(4 * n);
  function build(node, lo, hi) {
    ways[node] = hi - lo + 1;
    if (lo === hi) return;
    const mid = (lo + hi) >> 1;
    build(2 * node, lo, mid);
    build(2 * node + 1, mid + 1, hi);
  }
  function change(node, lo, hi, l, r, v) {
    if (l <= lo && hi <= r) {
      add[node] += v;
      low[node] += v;
      return;
    }
    const mid = (lo + hi) >> 1;
    const a = 2 * node;
    const b = a + 1;
    if (l <= mid) change(a, lo, mid, l, r, v);
    if (r > mid) change(b, mid + 1, hi, l, r, v);
    const best = Math.min(low[a], low[b]);
    ways[node] = (low[a] === best ? ways[a] : 0) + (low[b] === best ? ways[b] : 0);
    low[node] = best + add[node];
  }
  build(1, 1, n);
  const value = [0, ...series];
  const lastAt = new Map();
  const tops = [];
  const bottoms = [];
  let total = 0;
  for (let r = 1; r <= n; r++) {
    const v = value[r];
    change(1, 1, n, (lastAt.get(v) || 0) + 1, r, -1);
    lastAt.set(v, r);
    while (tops.length && value[tops[tops.length - 1]] <= v) {
      const j = tops.pop();
      const left = tops.length ? tops[tops.length - 1] : 0;
      change(1, 1, n, left + 1, j, v - value[j]);
    }
    tops.push(r);
    while (bottoms.length && value[bottoms[bottoms.length - 1]] >= v) {
      const j = bottoms.pop();
      const left = bottoms.length ? bottoms[bottoms.length - 1] : 0;
      change(1, 1, n, left + 1, j, value[j] - v);
    }
    bottoms.push(r);
    total += ways[1];
  }
  return total;
}

const n = data[0];
console.log(String(countLots(n, data.slice(1, n + 1))));
