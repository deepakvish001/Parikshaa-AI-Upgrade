const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// tests holds [l, r]. Return the smallest spread of each test.
function reachAfterOneOff(n, parent, tests) {
  const depth = new Int32Array(n + 1);
  const size = new Int32Array(n + 1).fill(1);
  const place = new Int32Array(n + 1);
  const room = new Int32Array(n + 1);
  const nodeAt = new Int32Array(n).fill(1);
  const low = [new Int32Array(n)];
  room[1] = 1;
  for (let i = 2; i <= n; i++) depth[i] = depth[parent[i]] + 1;
  for (let i = n; i >= 2; i--) size[parent[i]] += size[i];
  for (let i = 2; i <= n; i++) {
    const p = parent[i];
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
  const distance = (a, b) => {
    if (a === b) return 0;
    let x = place[a];
    let y = place[b];
    if (x > y) [x, y] = [y, x];
    const k = 31 - Math.clz32(y - x);
    const top = nodeAt[Math.min(low[k][x + 1], low[k][y - (1 << k) + 1])];
    return depth[a] + depth[b] - 2 * depth[top];
  };
  const join = (one, two) => {
    let best = one[0] >= two[0] ? one : two;
    for (let i = 1; i <= 2; i++)
      for (let j = 1; j <= 2; j++) {
        const d = distance(one[i], two[j]);
        if (d > best[0]) best = [d, one[i], two[j]];
      }
    return best;
  };
  const table = [Array.from({ length: n }, (_, i) => [0, i + 1, i + 1])];
  for (let k = 1; 1 << k <= n; k++) {
    const row = new Array(n - (1 << k) + 1);
    for (let i = 0; i < row.length; i++) row[i] = join(table[k - 1][i], table[k - 1][i + (1 << (k - 1))]);
    table.push(row);
  }
  const block = (l, r) => {
    const k = 31 - Math.clz32(r - l + 1);
    return join(table[k][l - 1], table[k][r - (1 << k)]);
  };
  const without = (l, r, off) => {
    if (off === l) return block(off + 1, r)[0];
    if (off === r) return block(l, off - 1)[0];
    return join(block(l, off - 1), block(off + 1, r))[0];
  };
  return tests.map(([l, r]) => {
    const [, a, b] = block(l, r);
    return Math.min(without(l, r, a), without(l, r, b));
  });
}

const n = data[0];
const q = data[1];
const parent = [0, 0, ...data.slice(2, n + 1)];
const tests = [];
for (let i = 0; i < q; i++) tests.push(data.slice(n + 1 + 2 * i, n + 3 + 2 * i));
console.log(reachAfterOneOff(n, parent, tests).join("\n"));
