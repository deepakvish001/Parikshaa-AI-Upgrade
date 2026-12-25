const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

const MAX = 1000000;
const lc = new Int32Array(MAX);
const rc = new Int32Array(MAX);
const firstEnd = new Int32Array(MAX);
const lastEnd = new Int32Array(MAX);
const widest = new Int32Array(MAX);
let used = 1;

function single(lo, hi, pos) {
  const id = used++;
  firstEnd[id] = pos;
  lastEnd[id] = pos;
  if (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (pos <= mid) lc[id] = single(lo, mid, pos);
    else rc[id] = single(mid + 1, hi, pos);
  }
  return id;
}

function unite(a, b) {
  if (!a) return b;
  if (!b) return a;
  if (!lc[a] && !rc[a]) return a;
  const l = unite(lc[a], lc[b]);
  const r = unite(rc[a], rc[b]);
  lc[a] = l;
  rc[a] = r;
  if (l && r) {
    firstEnd[a] = firstEnd[l];
    lastEnd[a] = lastEnd[r];
    widest[a] = Math.max(widest[l], widest[r], firstEnd[r] - lastEnd[l]);
  } else {
    const c = l || r;
    firstEnd[a] = firstEnd[c];
    lastEnd[a] = lastEnd[c];
    widest[a] = widest[c];
  }
  return a;
}

// Return the number of different words that are inside every stretch of k letters.
function countWords(n, k, s) {
  const edges = [new Map()];
  const link = [-1];
  const length = [0];
  const prefix = [];
  let last = 0;
  for (const ch of s) {
    const cur = length.length;
    edges.push(new Map());
    length.push(length[last] + 1);
    link.push(0);
    let p = last;
    for (; p >= 0 && !edges[p].has(ch); p = link[p]) edges[p].set(ch, cur);
    if (p >= 0) {
      const q = edges[p].get(ch);
      if (length[q] === length[p] + 1) {
        link[cur] = q;
      } else {
        const clone = length.length;
        edges.push(new Map(edges[q]));
        length.push(length[p] + 1);
        link.push(link[q]);
        for (; p >= 0 && edges[p].get(ch) === q; p = link[p]) edges[p].set(ch, clone);
        link[q] = clone;
        link[cur] = clone;
      }
    }
    last = cur;
    prefix.push(cur);
  }
  const states = length.length;
  const tree = new Int32Array(states);
  for (let pos = 1; pos <= n; pos++) tree[prefix[pos - 1]] = single(1, n, pos);
  const buckets = Array.from({ length: n + 1 }, () => []);
  for (let v = 1; v < states; v++) buckets[length[v]].push(v);
  let total = 0;
  for (let size = n; size > 0; size--) {
    for (const v of buckets[size]) {
      const x = tree[v];
      const shortest = length[link[v]] + 1;
      const longest = Math.min(size, k - widest[x] + 1, lastEnd[x] - n + k);
      if (firstEnd[x] <= k && longest >= shortest) total += longest - shortest + 1;
      const up = link[v];
      tree[up] = unite(tree[up], x);
    }
  }
  return total;
}

console.log(countWords(Number(data[0]), Number(data[1]), data[2]));
