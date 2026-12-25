const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function orderOf(k, rules) {
  const after = Array.from({ length: k + 1 }, () => []);
  const waiting = new Int32Array(k + 1);
  for (const [a, b] of rules) {
    after[a].push(b);
    waiting[b]++;
  }
  const order = [];
  for (let x = 1; x <= k; x++) if (waiting[x] === 0) order.push(x);
  for (let head = 0; head < order.length; head++) {
    for (const v of after[order[head]]) if (--waiting[v] === 0) order.push(v);
  }
  return order;
}

// above and left are lists of [a, b]. Return the k x k grid, or null if it is impossible.
function placeActors(k, above, left) {
  const rows = orderOf(k, above);
  const cols = orderOf(k, left);
  if (rows.length < k || cols.length < k) return null;
  const column = new Int32Array(k + 1);
  cols.forEach((x, j) => { column[x] = j; });
  const grid = Array.from({ length: k }, () => new Array(k).fill(0));
  rows.forEach((x, i) => { grid[i][column[x]] = x; });
  return grid;
}

const [k, r, c] = data;
const pairs = [];
for (let i = 0; i < r + c; i++) pairs.push([data[3 + 2 * i], data[4 + 2 * i]]);
const grid = placeActors(k, pairs.slice(0, r), pairs.slice(r));
console.log(grid === null ? "-1" : grid.map((line) => line.join(" ")).join("\n"));
