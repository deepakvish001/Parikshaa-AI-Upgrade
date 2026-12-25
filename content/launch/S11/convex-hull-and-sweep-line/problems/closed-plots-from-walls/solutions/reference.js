const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// A set of small numbers that knows ranks: a Fenwick tree with one flag a number.
function makeSet(m) {
  const tree = new Int32Array(m + 1);
  const has = new Uint8Array(m + 1);
  let high = 1;
  while (high * 2 <= m) high *= 2;
  const set = {
    size: 0,
    has,
    put(i, on) {
      if (has[i] === on) return;
      has[i] = on;
      const step = on ? 1 : -1;
      set.size += step;
      for (let at = i + 1; at <= m; at += at & -at) tree[at] += step;
    },
    rankOf(i) {
      let total = 0;
      for (let at = i; at > 0; at -= at & -at) total += tree[at];
      return total;
    },
    kth(k) {
      let at = 0;
      for (let step = high; step > 0; step >>= 1) {
        if (at + step <= m && tree[at + step] <= k) {
          at += step;
          k -= tree[at];
        }
      }
      return at;
    },
  };
  return set;
}

function closedPlots(x1, y1, x2, y2) {
  const n = x1.length;
  const events = [];
  const heights = [];
  for (let i = 0; i < n; i++) {
    if (y1[i] === y2[i]) {
      events.push([Math.min(x1[i], x2[i]), 0, i], [Math.max(x1[i], x2[i]), 2, i]);
      heights.push(y1[i]);
    } else {
      events.push([x1[i], 1, i]);
    }
  }
  events.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const levels = [...new Set(heights)].sort((a, b) => a - b);
  const m = levels.length;
  const below = (v) => {
    let lo = 0;
    let hi = m;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (levels[mid] < v) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const active = makeSet(m);
  const loose = makeSet(m);
  const owner = new Int32Array(m + 1);
  const parent = new Int32Array(n);
  for (let i = 0; i < n; i++) parent[i] = i;
  const root = (a) => {
    while (parent[a] !== a) {
      parent[a] = parent[parent[a]];
      a = parent[a];
    }
    return a;
  };
  let meetings = 0;
  let unions = 0;
  const join = (a, b) => {
    a = root(a);
    b = root(b);
    if (a !== b) {
      parent[a] = b;
      unions++;
    }
  };
  for (const [, kind, i] of events) {
    if (kind !== 1) {
      const y = below(y1[i]);
      const at = active.rankOf(y);
      if (kind === 0) {
        owner[y] = i;
        active.put(y, 1);
        loose.put(y, 1);
        if (at) loose.put(active.kth(at - 1), 1);
      } else {
        active.put(y, 0);
        if (loose.has[y]) {
          loose.put(y, 0);
          if (at) loose.put(active.kth(at - 1), 1);
        }
      }
    } else {
      const lo = active.rankOf(below(Math.min(y1[i], y2[i])));
      const hi = active.rankOf(below(Math.max(y1[i], y2[i]) + 1));
      if (hi > lo) {
        meetings += hi - lo;
        const first = active.kth(lo);
        const last = active.kth(hi - 1);
        join(i, owner[first]);
        const k = loose.rankOf(first);
        while (k < loose.size) {
          const y = loose.kth(k);
          if (y >= last) break;
          join(owner[y], owner[active.kth(active.rankOf(y) + 1)]);
          loose.put(y, 0);
        }
      }
    }
  }
  return meetings - unions;
}

const n = data[0];
const cols = [[], [], [], []];
for (let i = 0; i < 4 * n; i++) cols[i % 4].push(data[1 + i]);
console.log(String(closedPlots(...cols)));
