const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// links[d] = [u, v], requests[j] = [u, lo, hi, k], stations from 1. Return the days.
function firstDays(h, links, requests) {
  const n = h.length;
  const m = links.length;
  const q = requests.length;
  const parent = new Int32Array(n);
  const size = new Int32Array(n);
  const nxt = new Int32Array(n).fill(-1);
  const tail = new Int32Array(n);
  const reset = () => {
    for (let i = 0; i < n; i++) {
      parent[i] = i;
      size[i] = 1;
    }
  };
  const find = (x) => {
    while (parent[x] !== x) x = parent[x] = parent[parent[x]];
    return x;
  };
  const unite = ([u, v]) => {
    let a = find(u - 1);
    let b = find(v - 1);
    if (a === b) return null;
    if (size[a] < size[b]) [a, b] = [b, a];
    parent[b] = a;
    size[a] += size[b];
    return [a, b];
  };
  reset();
  for (let i = 0; i < n; i++) tail[i] = i;
  for (const link of links) {
    const pair = unite(link);
    if (pair !== null) {
      const [a, b] = pair;
      nxt[tail[a]] = b;
      tail[a] = tail[b];
    }
  }
  let base = 1;
  while (base < n) base *= 2;
  const tree = Array.from({ length: 2 * base }, () => []);
  const place = new Int32Array(n);
  let filled = 0;
  for (let root = 0; root < n; root++) {
    if (find(root) !== root) continue;
    for (let x = root; x >= 0; x = nxt[x]) {
      place[x] = filled;
      tree[base + filled++] = [h[x]];
    }
  }
  for (let i = base - 1; i > 0; i--) tree[i] = tree[2 * i].concat(tree[2 * i + 1]).sort((a, b) => a - b);
  const below = (row, v) => {
    let a = 0;
    let b = row.length;
    while (a < b) {
      const mid = (a + b) >> 1;
      if (row[mid] < v) a = mid + 1;
      else b = mid;
    }
    return a;
  };
  const lo = new Array(q).fill(0);
  const hi = new Array(q).fill(m + 1);
  while (true) {
    const ask = Array.from({ length: m + 1 }, () => []);
    let active = false;
    for (let j = 0; j < q; j++) {
      if (lo[j] < hi[j]) {
        ask[(lo[j] + hi[j]) >> 1].push(j);
        active = true;
      }
    }
    if (!active) break;
    reset();
    for (let day = 0; day <= m; day++) {
      if (day > 0) unite(links[day - 1]);
      for (const j of ask[day]) {
        const [u, low, high, k] = requests[j];
        const root = find(u - 1);
        let got = 0;
        for (let a = place[root] + base, b = a + size[root]; a < b; a >>= 1, b >>= 1) {
          if (a & 1) {
            got += below(tree[a], high + 1) - below(tree[a], low);
            a++;
          }
          if (b & 1) {
            --b;
            got += below(tree[b], high + 1) - below(tree[b], low);
          }
        }
        if (got >= k) hi[j] = day;
        else lo[j] = day + 1;
      }
    }
  }
  return lo.map((d) => (d <= m ? d : -1));
}

const [n, m, q] = data;
const links = [];
for (let i = 0; i < m; i++) links.push([data[3 + n + 2 * i], data[4 + n + 2 * i]]);
const requests = [];
for (let j = 0; j < q; j++) requests.push(data.slice(3 + n + 2 * m + 4 * j, 7 + n + 2 * m + 4 * j));
console.log(firstDays(data.slice(3, 3 + n), links, requests).join("\n"));
