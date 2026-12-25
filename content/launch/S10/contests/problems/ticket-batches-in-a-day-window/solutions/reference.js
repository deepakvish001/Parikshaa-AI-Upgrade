const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const TOP = 1 << 17;

function put(t, at, value) {
  let node = at + TOP;
  t[node] = value;
  for (node >>= 1; node; node >>= 1) t[node] = Math.max(t[2 * node], t[2 * node + 1]);
}

function rangeMax(t, lo, hi) {
  let best = 0;
  for (lo += TOP, hi += TOP + 1; lo < hi; lo >>= 1, hi >>= 1) {
    if (lo & 1) best = Math.max(best, t[lo++]);
    if (hi & 1) best = Math.max(best, t[--hi]);
  }
  return best;
}

// a[0] is the ticket of day 1. queries[i] is [l, r]. Return the answers in order.
function countBatches(n, a, g, queries) {
  const tree = new Int32Array(2 * TOP);
  const liveTree = new Int32Array(2 * TOP);
  const low = new Int32Array(TOP);
  const high = new Int32Array(TOP);
  const bit = new Int32Array(n + 2);
  const add = (i, d) => {
    for (; i <= n; i += i & -i) bit[i] += d;
  };
  const drop = (v) => {
    add(low[v], -1);
    add(high[v] + 1, 1);
  };
  const waiting = Array.from({ length: n + 1 }, () => []);
  queries.forEach(([, r], i) => waiting[r].push(i));
  const answer = new Array(queries.length).fill(0);
  for (let r = 1; r <= n; r++) {
    const u = a[r - 1];
    const from = Math.max(1, u - g);
    let v;
    while (from < u && (v = rangeMax(liveTree, from, u - 1)) > 0) {
      drop(v);
      put(liveTree, v, 0);
    }
    if (liveTree[u + TOP]) drop(u);
    put(liveTree, u, u);
    put(tree, u, r);
    low[u] = rangeMax(tree, u + 1, Math.min(TOP - 1, u + g)) + 1;
    high[u] = r;
    add(low[u], 1);
    add(r + 1, -1);
    for (const k of waiting[r]) {
      let total = 0;
      for (let i = queries[k][0]; i; i &= i - 1) total += bit[i];
      answer[k] = total;
    }
  }
  return answer;
}

const [n, q, g] = data;
const a = data.slice(3, 3 + n);
const queries = [];
for (let i = 0; i < q; i++) queries.push([data[3 + n + 2 * i], data[4 + n + 2 * i]]);
console.log(countBatches(n, a, g, queries).join("\n"));
