const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// arrays are indexed 1..n (parent and length from 2). Return the smallest cost.
function cheapestTwo(n, w, parent, length) {
  const zeros = () => new Array(n + 1).fill(0);
  const inW = w.slice(), down = zeros(), dist = zeros(), everyone = zeros();
  const heavy = zeros(), second = zeros(), head = zeros(), nxt = zeros();
  for (let v = n; v > 1; v--) {
    const p = parent[v];
    inW[p] += inW[v];
    down[p] += down[v] + inW[v] * length[v];
    nxt[v] = head[p];
    head[p] = v;
    if (!heavy[p] || inW[v] > inW[heavy[p]]) {
      second[p] = heavy[p];
      heavy[p] = v;
    } else if (!second[p] || inW[v] > inW[second[p]]) {
      second[p] = v;
    }
  }
  const total = inW[1];
  everyone[1] = down[1];
  for (let v = 2; v <= n; v++) {
    dist[v] = dist[parent[v]] + length[v];
    everyone[v] = everyone[parent[v]] + (total - 2 * inW[v]) * length[v];
  }
  const order = [], level = zeros(), stack = [1], pos = zeros(), finish = zeros(), path = zeros();
  while (stack.length) {
    const v = stack.pop();
    order.push(v);
    for (let c = head[v]; c; c = nxt[c]) {
      level[c] = level[v] + 1;
      if (c !== heavy[v]) stack.push(c);
    }
    if (heavy[v]) stack.push(heavy[v]);
  }
  for (let i = n - 1; i >= 0; i--) {
    const v = order[i];
    pos[v] = i;
    finish[v] = heavy[v] ? finish[heavy[v]] : i + 1;
  }
  const last = (list, lo, hi, weight) => {
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (2 * inW[list[mid]] > weight) lo = mid;
      else hi = mid - 1;
    }
    return lo;
  };
  const deepest = (from, weight) => order[last(order, pos[from], finish[from] - 1, weight)];
  let best = Infinity;
  for (const v of order) {
    const depth = level[v];
    path[depth] = v;
    if (v === 1) continue;
    const mine = inW[v], rest = total - mine;
    const low = deepest(v, mine);
    let cost = everyone[low] - (everyone[v] - down[v]) - rest * (dist[low] - dist[v]);
    const at = last(path, 0, depth - 1, total + mine);
    const a = path[at];
    const c = heavy[a] === path[at + 1] ? second[a] : heavy[a];
    let high = a;
    if (c && 2 * inW[c] > rest) high = deepest(c, rest);
    cost += everyone[high] - down[v] - mine * (dist[v] + dist[high] - 2 * dist[a]);
    best = Math.min(best, cost);
  }
  return best;
}

const n = data[0];
const w = [0, ...data.slice(1, n + 1)];
const parent = new Array(n + 1).fill(0), length = parent.slice();
for (let i = 2; i <= n; i++) [parent[i], length[i]] = data.slice(n + 1 + 2 * (i - 2), n + 3 + 2 * (i - 2));
console.log(String(cheapestTwo(n, w, parent, length)));
