const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

function findRoot(parent, x) {
  while (parent[x] !== x) {
    parent[x] = parent[parent[x]];
    x = parent[x];
  }
  return x;
}

// a, b: wishes of rows and columns. cells: [row, column], 1-based. Return k counts.
function waysAfterEach(a, b, cells) {
  const h = a.length;
  const odd = a.concat(b);
  const parent = odd.map((_, i) => i);
  const sz = odd.map(() => 1);
  let bad = 0;
  for (const v of odd) bad += v;
  let power = 1;
  const out = [];
  for (const [r, c] of cells) {
    let x = findRoot(parent, r - 1);
    let y = findRoot(parent, h + c - 1);
    if (x === y) {
      power = (power * 2) % MOD;
    } else {
      if (sz[x] < sz[y]) [x, y] = [y, x];
      bad -= odd[x] + odd[y];
      parent[y] = x;
      sz[x] += sz[y];
      odd[x] ^= odd[y];
      bad += odd[x];
    }
    out.push(bad ? 0 : power);
  }
  return out;
}

const [h, w, k] = data;
const a = data.slice(3, 3 + h);
const b = data.slice(3 + h, 3 + h + w);
const cells = [];
for (let i = 0; i < k; i++) cells.push([data[3 + h + w + 2 * i], data[4 + h + w + 2 * i]]);
console.log(waysAfterEach(a, b, cells).join(" "));
