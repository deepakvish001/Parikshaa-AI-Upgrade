const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const NO_PLAN = -Infinity;

// A leftist heap over the offices, smallest key on top.
class Heap {
  constructor(gain, sign) {
    this.key = gain.map((x) => sign * x);
    this.left = new Int32Array(gain.length);
    this.right = new Int32Array(gain.length);
    this.dist = new Int32Array(gain.length).fill(1);
    this.dist[0] = 0;
  }
  join(x, y) {
    if (x === 0 || y === 0) return x + y;
    if (this.key[y] < this.key[x]) [x, y] = [y, x];
    const b = this.join(this.right[x], y);
    const a = this.left[x];
    const turn = this.dist[a] < this.dist[b];
    this.left[x] = turn ? b : a;
    this.right[x] = turn ? a : b;
    this.dist[x] = this.dist[this.right[x]] + 1;
    return x;
  }
  withoutTop(x) {
    return this.join(this.left[x], this.right[x]);
  }
}

// All arrays are 1-based (index 0 is not used). Return the total or NO_PLAN.
function bestStalls(n, parent, gain, lo, hi) {
  const small = new Heap(gain, 1);
  const large = new Heap(gain, -1);
  const low = new Int32Array(n + 1);
  const high = new Int32Array(n + 1);
  const gone = new Uint8Array(n + 1);
  const least = new Int32Array(n + 1);
  const most = new Int32Array(n + 1);
  let fixed = 0;
  for (let v = n; v >= 1; v--) {
    let smallest = small.join(low[v], v);
    let largest = large.join(high[v], v);
    most[v]++;
    if (lo[v] > most[v] || hi[v] < least[v]) return NO_PLAN;
    while (most[v] > hi[v]) {
      const x = smallest;
      smallest = small.withoutTop(x);
      if (gone[x]) continue;
      gone[x] = 1;
      most[v]--;
    }
    while (least[v] < lo[v]) {
      const x = largest;
      largest = large.withoutTop(x);
      if (gone[x]) continue;
      gone[x] = 1;
      fixed += gain[x];
      least[v]++;
    }
    const up = parent[v];
    most[up] += most[v];
    low[up] = small.join(low[up], smallest);
    high[up] = large.join(high[up], largest);
    least[up] += least[v];
  }
  for (let v = 1; v <= n; v++) if (!gone[v] && gain[v] > 0) fixed += gain[v];
  return fixed;
}

const [n, m] = data;
const parent = [0, 0].concat(data.slice(2, n + 1));
const gain = [0].concat(data.slice(n + 1, 2 * n + 1));
const lo = new Array(n + 1).fill(0);
const hi = new Array(n + 1).fill(n);
for (let j = 0; j < m; j++) {
  const at = 2 * n + 1 + 3 * j;
  lo[data[at]] = data[at + 1];
  hi[data[at]] = data[at + 2];
}
const best = bestStalls(n, parent, gain, lo, hi);
console.log(best === NO_PLAN ? "IMPOSSIBLE" : String(best));
