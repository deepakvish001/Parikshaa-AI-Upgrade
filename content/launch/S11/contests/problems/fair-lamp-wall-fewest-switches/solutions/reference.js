const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest number of switches to press, or -1.
function fewestSwitches(r, c, row, col, want) {
  const n = r + c;
  const parent = new Int32Array(n);
  const flip = new Int32Array(n);
  const size = new Int32Array(n).fill(1);
  const ones = new Int32Array(n);
  for (let v = 0; v < n; v++) parent[v] = v;
  const root = (x) => {
    if (parent[x] === x) return x;
    const top = root(parent[x]);
    flip[x] ^= flip[parent[x]];
    parent[x] = top;
    return top;
  };
  for (let i = 0; i < row.length; i++) {
    const a = row[i] - 1;
    const b = r + col[i] - 1;
    let x = root(a);
    let y = root(b);
    const diff = flip[a] ^ flip[b] ^ want[i];
    if (x === y) {
      if (diff) return -1;
      continue;
    }
    if (size[x] < size[y]) [x, y] = [y, x];
    parent[y] = x;
    flip[y] = diff;
    ones[x] += diff ? size[y] - ones[y] : ones[y];
    size[x] += size[y];
  }
  let total = 0;
  for (let v = 0; v < n; v++) if (parent[v] === v) total += Math.min(ones[v], size[v] - ones[v]);
  return total;
}

const [r, c, k] = data;
const row = [];
const col = [];
const want = [];
for (let i = 0; i < k; i++) {
  row.push(data[3 + 3 * i]);
  col.push(data[4 + 3 * i]);
  want.push(data[5 + 3 * i]);
}
console.log(fewestSwitches(r, c, row, col, want));
