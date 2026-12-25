const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i], length[i] describe the line above pole i (i = 2..n). Return [size, start].
function longestRun(n, parent, length, budget, request) {
  const size = new Int32Array(n + 1).fill(1);
  const place = new Int32Array(n + 1);
  const room = new Int32Array(n + 1);
  const nodeAt = new Int32Array(n).fill(1);
  const far = new Int32Array(n + 1);
  const low = [new Int32Array(n)];
  room[1] = 1;
  for (let i = n; i >= 2; i--) size[parent[i]] += size[i];
  for (let i = 2; i <= n; i++) {
    const p = parent[i];
    far[i] = far[p] + length[i];
    place[i] = room[p];
    room[p] += size[i];
    room[i] = place[i] + 1;
    nodeAt[place[i]] = i;
    low[0][place[i]] = place[p];
  }
  for (let k = 1; 1 << k <= n; k++) {
    const row = new Int32Array(n - (1 << k) + 1);
    for (let i = 0; i < row.length; i++) row[i] = Math.min(low[k - 1][i], low[k - 1][i + (1 << (k - 1))]);
    low.push(row);
  }
  const span = (x, y) => {
    if (x === y) return 0;
    if (x > y) [x, y] = [y, x];
    const k = 31 - Math.clz32(y - x);
    const top = nodeAt[Math.min(low[k][x + 1], low[k][y - (1 << k) + 1])];
    return far[nodeAt[x]] + far[nodeAt[y]] - 2 * far[top];
  };
  const tree = new Int32Array(n + 1);
  const copies = new Int32Array(n);
  const mark = (x, delta) => {
    for (let i = x + 1; i <= n; i += i & -i) tree[i] += delta;
  };
  const before = (x) => {
    let total = 0;
    for (; x > 0; x &= x - 1) total += tree[x];
    return total;
  };
  const nth = (k) => {
    let pos = 0;
    for (let bit = 1 << 16; bit > 0; bit >>= 1)
      if (pos + bit <= n && tree[pos + bit] < k) {
        pos += bit;
        k -= tree[pos];
      }
    return pos;
  };
  const extra = (x, others) => {
    if (others === 0) return 0;
    const r = before(x);
    const left = nth(r > 0 ? r : others);
    const right = nth(r < others ? r + 1 : 1);
    return span(left, x) + span(x, right) - span(left, right);
  };
  let present = 0;
  let circle = 0;
  let best = 0;
  let start = 0;
  let first = 0;
  for (let last = 0; last < request.length; last++) {
    const x = place[request[last]];
    if (copies[x] === 0) {
      circle += extra(x, present);
      mark(x, 1);
      present++;
    }
    copies[x]++;
    while (circle > 2 * budget) {
      const y = place[request[first++]];
      if (--copies[y] === 0) {
        mark(y, -1);
        present--;
        circle -= extra(y, present);
      }
    }
    if (last - first + 1 > best) {
      best = last - first + 1;
      start = first + 1;
    }
  }
  return [best, start];
}

const n = data[0];
const m = data[1];
const parent = [0, 0, ...data.slice(3, n + 2)];
const length = [0, 0, ...data.slice(n + 2, 2 * n + 1)];
const request = data.slice(data.length - m);
console.log(longestRun(n, parent, length, data[2], request).join(" "));
