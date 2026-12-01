const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A binary min-heap of [level, cell], compared by level and then cell.
class Heap {
  constructor() {
    this.a = [];
  }
  size() {
    return this.a.length;
  }
  less(x, y) {
    return x[0] !== y[0] ? x[0] < y[0] : x[1] < y[1];
  }
  push(v) {
    const a = this.a;
    a.push(v);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!this.less(a[i], a[p])) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }
  pop() {
    const a = this.a;
    const top = a[0];
    const last = a.pop();
    if (a.length > 0) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1;
        const r = l + 1;
        let b = i;
        if (l < a.length && this.less(a[l], a[b])) b = l;
        if (r < a.length && this.less(a[r], a[b])) b = r;
        if (b === i) break;
        [a[b], a[i]] = [a[i], a[b]];
        i = b;
      }
    }
    return top;
  }
}

// h is a flat array of rows * cols heights. Grow inwards from the edge, always from the lowest level.
function trappedWater(h, rows, cols) {
  const seen = new Uint8Array(rows * cols);
  const heap = new Heap();
  for (let i = 0; i < rows; i++)
    for (let j = 0; j < cols; j++)
      if (i === 0 || j === 0 || i === rows - 1 || j === cols - 1) {
        heap.push([h[i * cols + j], i * cols + j]);
        seen[i * cols + j] = 1;
      }
  let water = 0;
  let wet = 0;
  const di = [-1, 1, 0, 0];
  const dj = [0, 0, -1, 1];
  while (heap.size() > 0) {
    const [level, cell] = heap.pop();
    const i = Math.floor(cell / cols);
    const j = cell % cols;
    for (let d = 0; d < 4; d++) {
      const x = i + di[d];
      const y = j + dj[d];
      if (x < 0 || y < 0 || x >= rows || y >= cols || seen[x * cols + y]) continue;
      seen[x * cols + y] = 1;
      const hv = h[x * cols + y];
      if (hv < level) {
        water += level - hv;
        wet++;
        heap.push([level, x * cols + y]);
      } else {
        heap.push([hv, x * cols + y]);
      }
    }
  }
  return [water, wet];
}

const t = Number(data[0]);
let pos = 1;
const out = [];
for (let q = 0; q < t; q++) {
  const rows = Number(data[pos]);
  const cols = Number(data[pos + 1]);
  pos += 2;
  const h = new Array(rows * cols);
  for (let i = 0; i < rows * cols; i++) h[i] = Number(data[pos++]);
  out.push(trappedWater(h, rows, cols).join(" "));
}
process.stdout.write(out.join("\n") + "\n");
