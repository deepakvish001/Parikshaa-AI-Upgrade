const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// roads[i] = [u, v, rule]. Return [how many k, closest k], or [0, 0] if impossible.
function bluePoles(n, roads, h) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, c] of roads) {
    near[u].push(2 * v + c);
    near[v].push(2 * u + c);
  }
  const colour = new Int8Array(n + 1).fill(-1);
  const many = new Int32Array(n + 1);
  let base = 0;
  for (let start = 1; start <= n; start++) {
    if (colour[start] >= 0) continue;
    colour[start] = 0;
    const group = [start];
    let ones = 0;
    for (let i = 0; i < group.length; i++) {
      const u = group[i];
      ones += colour[u];
      for (const code of near[u]) {
        const v = code >> 1, want = colour[u] ^ (code & 1);
        if (colour[v] < 0) {
          colour[v] = want;
          group.push(v);
        } else if (colour[v] !== want) {
          return [0, 0];
        }
      }
    }
    base += Math.min(ones, group.length - ones);
    many[Math.abs(group.length - 2 * ones)]++;
  }
  const reach = new Uint32Array((n >> 5) + 1);
  reach[0] = 1;
  for (let d = 1; d <= n; d++) {
    let left = many[d];
    if (left > 2) {
      const pairs = (left - 1) >> 1;
      many[2 * d] += pairs;
      left -= 2 * pairs;
    }
    const w = d >> 5, b = d & 31;
    while (left-- > 0) {
      for (let i = reach.length - 1; i >= w; i--) {
        let x = reach[i - w] << b;
        if (b > 0 && i > w) x |= reach[i - w - 1] >>> (32 - b);
        reach[i] |= x;
      }
    }
  }
  let kinds = 0, best = -1;
  for (let k = base; k <= n; k++) {
    const s = k - base;
    if (((reach[s >> 5] >>> (s & 31)) & 1) === 0) continue;
    kinds++;
    if (best < 0 || Math.abs(k - h) < Math.abs(best - h)) best = k;
  }
  return [kinds, best];
}

const [n, m, h] = data;
const roads = [];
for (let i = 0; i < m; i++) roads.push([data[3 + 3 * i], data[4 + 3 * i], data[5 + 3 * i]]);
const [kinds, best] = bluePoles(n, roads, h);
console.log(kinds === 0 ? "-1" : kinds + " " + best);
