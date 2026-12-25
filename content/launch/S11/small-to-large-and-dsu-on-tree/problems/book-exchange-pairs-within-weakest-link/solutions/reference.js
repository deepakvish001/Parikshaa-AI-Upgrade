const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// books[i] for library i = 1..n; links is an array of [u, v, c]. Return the number of pairs.
function exchangePairs(n, books, links) {
  const top = 100000;
  const root = new Int32Array(n + 1);
  const size = new Int32Array(n + 1).fill(1);
  const tail = new Int32Array(n + 1);
  const nxt = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) root[i] = tail[i] = i;
  const find = (x) => {
    while (root[x] !== x) {
      root[x] = root[root[x]];
      x = root[x];
    }
    return x;
  };
  links.sort((p, q) => q[2] - p[2]);
  const joins = [];
  for (const [u, v, c] of links) {
    let a = find(u);
    let b = find(v);
    if (size[a] < size[b]) [a, b] = [b, a];
    joins.push([a, size[a], b, size[b], c]);
    nxt[tail[a]] = b;
    tail[a] = tail[b];
    root[b] = a;
    size[a] += size[b];
  }
  const order = [];
  const pos = new Int32Array(n + 1);
  for (let x = find(1); x; x = nxt[x]) {
    pos[x] = order.length;
    order.push(x);
  }
  const events = Array.from({ length: n + 1 }, () => []);
  for (const [a, sizeA, b, sizeB, c] of joins) {
    const from = pos[a];
    const to = from + sizeA;
    for (let k = pos[b]; k < pos[b] + sizeB; k++) {
      const lo = Math.max(1, books[order[k]] - c);
      const hi = Math.min(top, books[order[k]] + c);
      events[to].push(lo, hi, 1);
      events[from].push(lo, hi, -1);
    }
  }
  const tree = new Int32Array(top + 1);
  let total = 0;
  for (let length = 0; length <= n; length++) {
    if (length > 0) for (let v = books[order[length - 1]]; v <= top; v += v & -v) tree[v]++;
    const list = events[length];
    for (let e = 0; e < list.length; e += 3) {
      let fit = 0;
      for (let v = list[e + 1]; v > 0; v &= v - 1) fit += tree[v];
      for (let v = list[e] - 1; v > 0; v &= v - 1) fit -= tree[v];
      total += list[e + 2] * fit;
    }
  }
  return total;
}

const n = data[0];
const books = [0, ...data.slice(1, n + 1)];
const links = [];
for (let j = 0; j < n - 1; j++) links.push(data.slice(n + 1 + 3 * j, n + 4 + 3 * j));
console.log(String(exchangePairs(n, books, links)));
