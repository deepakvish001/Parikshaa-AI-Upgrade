const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p holds the pages of book 0, copies[j - 1] = [f, x, v] of book j. Return the book numbers in order.
function shelfOrder(p, copies) {
  const q = copies.length;
  let height = 0;
  while (1 << height < p.length) height++;
  const size = 1 << height;
  // nodes 1..2*size-1: the tree of book 0; then height + 1 new nodes for each copy, from its root down
  const end = 2 * size + q * (height + 1);
  const left = new Int32Array(end);
  const right = new Int32Array(end);
  const rank = new Int32Array(end);
  for (let i = 1; i < size; i++) {
    left[i] = 2 * i;
    right[i] = 2 * i + 1;
  }
  p.forEach((x, i) => (rank[size + i] = x));
  const root = [1];
  let node = 2 * size;
  for (const [f, x, v] of copies) {
    let old = root[f];
    root.push(node);
    for (let d = height - 1; d >= 0; d--, node++) {
      if (((x - 1) >> d) & 1) {
        left[node] = left[old];
        right[node] = node + 1;
        old = right[old];
      } else {
        left[node] = node + 1;
        right[node] = right[old];
        old = left[old];
      }
    }
    rank[node++] = v;
  }
  const base = 200001; // larger than every rank
  for (let d = height - 1; d >= 0; d--) {
    const blocks = [];
    for (let b = 1 << d; b < 2 << d; b++) blocks.push(b);
    for (let b = 2 * size + d; b < end; b += height + 1) blocks.push(b);
    const pairs = Float64Array.from(blocks, (b) => rank[left[b]] * base + rank[right[b]]);
    const sorted = pairs.slice().sort();
    let kinds = 0;
    for (let i = 0; i < sorted.length; i++) {
      if (i === 0 || sorted[i] !== sorted[kinds - 1]) sorted[kinds++] = sorted[i];
    }
    for (let i = 0; i < blocks.length; i++) {
      let lo = 0;
      let hi = kinds - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (sorted[mid] < pairs[i]) lo = mid + 1;
        else hi = mid;
      }
      rank[blocks[i]] = lo;
    }
  }
  return root.map((_, j) => j).sort((a, b) => rank[root[a]] - rank[root[b]] || a - b);
}

const [n, q] = data;
const p = data.slice(2, 2 + n);
const copies = [];
for (let j = 0, at = 2 + n; j < q; j++, at += 3) copies.push([data[at], data[at + 1], data[at + 2]]);
console.log(shelfOrder(p, copies).join(" "));
