const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// power is indexed 1..n, tunnels is a list of [u, v, gap]. Return the smallest total power.
function leastPower(n, power, tunnels) {
  const near = Array.from({ length: n + 1 }, () => []);
  const room = new Int32Array(n + 1).fill(1);
  for (const [u, v, gap] of tunnels) {
    near[u].push([v, gap]);
    near[v].push([u, gap]);
    room[u] += 2 * gap - 1;
    room[v] += 2 * gap - 1;
  }
  const parent = new Int32Array(n + 1);
  const wall = new Int32Array(n + 1);
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const v = order[i];
    for (const [u, gap] of near[v]) {
      if (u === parent[v]) continue;
      parent[u] = v;
      wall[u] = gap;
      order.push(u);
    }
  }
  const base = new Float64Array(n + 1);
  const table = [];
  for (let v = 0; v <= n; v++) table.push(new Float64Array(room[v] + 1));
  for (let i = n - 1; i >= 0; i--) {
    const v = order[i];
    const high = room[v];
    const p = parent[v];
    const gap = wall[v];
    const mine = table[v];
    const left = new Float64Array(high + 1);
    const right = new Float64Array(high + 2);
    left[0] = Infinity;
    right[high + 1] = Infinity;
    for (let c = 1; c <= high; c++) {
      mine[c] += power[v] * c;
      left[c] = Math.min(left[c - 1], mine[c]);
    }
    for (let c = high; c >= 1; c--) right[c] = Math.min(right[c + 1], mine[c]);
    const lowest = left[high];
    base[p] += base[v] + lowest;
    if (p === 0) break;
    const top = Math.min(room[p], high + gap - 1);
    for (let c = 1; c <= top; c++) {
      const a = c > gap ? left[c - gap] : Infinity;
      const b = c + gap <= high ? right[c + gap] : Infinity;
      table[p][c] += Math.min(a, b) - lowest;
    }
  }
  return base[0];
}

const n = data[0];
const power = [0, ...data.slice(1, n + 1)];
const tunnels = [];
for (let i = 0; i < n - 1; i++) tunnels.push(data.slice(n + 1 + 3 * i, n + 4 + 3 * i));
console.log(String(leastPower(n, power, tunnels)));
