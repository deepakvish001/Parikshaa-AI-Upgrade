const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of pieces of paper.
function countPieces(n, x1, y1, x2, y2) {
  const found = [];
  for (let i = 0; i < n; i++) if (y1[i] === y2[i]) found.push(y1[i]);
  const heights = Int32Array.from(found).sort();
  let size = 1;
  while (size < heights.length) size *= 2;
  const active = new Int32Array(2 * size);
  const group = new Int32Array(2 * size).fill(-1);
  const parent = new Int32Array(n);
  for (let i = 0; i < n; i++) parent[i] = i;
  let crossings = 0;
  const find = (a) => {
    while (parent[a] !== a) a = parent[a] = parent[parent[a]];
    return a;
  };
  const pull = (node) => {
    const a = 2 * node, b = a + 1;
    active[node] = active[a] + active[b];
    if (!active[a]) group[node] = group[b];
    else if (!active[b]) group[node] = group[a];
    else if (group[a] >= 0 && group[b] >= 0 && find(group[a]) === find(group[b])) group[node] = group[a];
    else group[node] = -1;
  };
  const cross = (node, low, high, left, right, cut) => {
    if (right <= low || high <= left || !active[node]) return;
    if (left <= low && high <= right && group[node] >= 0) {
      crossings += active[node];
      const a = find(cut), b = find(group[node]);
      if (a !== b) parent[a] = b;
      return;
    }
    const mid = (low + high) >> 1;
    cross(2 * node, low, mid, left, right, cut);
    cross(2 * node + 1, mid, high, left, right, cut);
    pull(node);
  };
  const below = (y) => {
    let low = 0, high = heights.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (heights[mid] < y) low = mid + 1;
      else high = mid;
    }
    return low;
  };
  const keys = [];
  for (let i = 0; i < n; i++) {
    if (y1[i] === y2[i]) keys.push(x1[i] * 1000000 + i, x2[i] * 1000000 + 100000 + i);
    else keys.push(x1[i] * 1000000 + 200000 + i);
  }
  for (const key of Float64Array.from(keys).sort()) {
    const code = key % 1000000, kind = Math.floor(code / 100000), i = code % 100000;
    if (kind === 2) {
      cross(1, 0, size, below(y1[i]), below(y2[i]), i);
    } else {
      let node = size + below(y1[i]);
      active[node] = kind === 0 ? 1 : 0;
      group[node] = kind === 0 ? i : -1;
      for (node >>= 1; node; node >>= 1) pull(node);
    }
  }
  let groups = 0;
  for (let i = 0; i < n; i++) if (find(i) === i) groups++;
  return crossings - n + groups + 1;
}

const n = data[0];
const x1 = [], y1 = [], x2 = [], y2 = [];
for (let i = 0; i < n; i++) {
  x1.push(data[1 + 4 * i]);
  y1.push(data[2 + 4 * i]);
  x2.push(data[3 + 4 * i]);
  y2.push(data[4 + 4 * i]);
}
console.log(String(countPieces(n, x1, y1, x2, y2)));
