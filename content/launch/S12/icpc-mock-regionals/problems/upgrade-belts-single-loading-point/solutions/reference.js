const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// belts holds [u, v, w]. Return [P, count], or [-1, 0] when there is no answer.
function cheapestPower(n, belts) {
  const out = Array.from({ length: n + 1 }, () => []);
  const back = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of belts) {
    out[u].push([v, 0]);
    back[v].push([u, 0]);
    out[v].push([u, w]);
    back[u].push([v, w]);
  }
  const spread = (graph, start, seen, power) => {
    const stack = [start];
    seen[start] = 1;
    let reached = 1;
    while (stack.length) {
      for (const [y, cost] of graph[stack.pop()]) {
        if (cost <= power && !seen[y]) {
          seen[y] = 1;
          stack.push(y);
          reached++;
        }
      }
    }
    return reached;
  };
  const good = (power) => {
    const seen = new Uint8Array(n + 1);
    let root = 1;
    for (let s = 1; s <= n; s++) {
      if (!seen[s]) {
        root = s;
        spread(out, s, seen, power);
      }
    }
    if (spread(out, root, new Uint8Array(n + 1), power) < n) return 0;
    return spread(back, root, new Uint8Array(n + 1), power);
  };
  const levels = [0, ...belts.map((b) => b[2])].sort((x, y) => x - y);
  if (!good(levels[levels.length - 1])) return [-1, 0];
  let low = -1;
  let high = levels.length - 1;
  while (high - low > 1) {
    const mid = (low + high) >> 1;
    if (good(levels[mid])) high = mid;
    else low = mid;
  }
  return [levels[high], good(levels[high])];
}

const [n, m] = data;
const belts = [];
for (let j = 0; j < m; j++) belts.push(data.slice(2 + 3 * j, 5 + 3 * j));
const [power, count] = cheapestPower(n, belts);
console.log(power < 0 ? "-1" : `${power} ${count}`);
