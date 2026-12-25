const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function keepHalves(n, kind, worth, near) {
  // last[a]: the best five neighbours of a, of five different kinds
  const last = Array.from({ length: n + 1 }, () => []);
  const order = Array.from({ length: n }, (_, i) => i + 1).sort((i, j) => worth[j] - worth[i]);
  for (const b of order) {
    for (const a of near[b]) {
      if (last[a].length === 5 || kind[a] === kind[b]) continue;
      if (last[a].every((x) => kind[x] !== kind[b])) last[a].push(b);
    }
  }
  const halves = [[]];
  for (let u = 1; u <= n; u++) {
    const options = [];
    for (const a of near[u]) {
      if (kind[a] === kind[u]) continue;
      for (const b of last[a]) if (kind[b] !== kind[u]) options.push([worth[a] + worth[b], kind[a], kind[b]]);
    }
    options.sort((p, q) => q[0] - p[0]);
    const kept = [];
    for (const h of options) {
      let withA = 0;
      let withB = 0;
      let same = false;
      for (const k of kept) {
        const a = k[1] === h[1] || k[2] === h[1];
        const b = k[1] === h[2] || k[2] === h[2];
        if (a) withA++;
        if (b) withB++;
        if (a && b) same = true;
      }
      if (same || withA === 4 || withB === 4) continue;
      kept.push(h);
      if (kept.length === 13) break;
    }
    halves.push(kept);
  }
  return halves;
}

function join(first, second, ku, kv, two, best) {
  // improve best with two halves that fit; two is the worth of the middle caves
  if (ku === kv || second.length === 0) return best;
  for (const [w, a, b] of first) {
    if (two + w + second[0][0] <= best) break;
    if (a === kv || b === kv) continue;
    for (const [x, c, d] of second) {
      if (two + w + x <= best) break;
      if (c === ku || d === ku || c === a || c === b || d === a || d === b) continue;
      best = two + w + x;
      break;
    }
  }
  return best;
}

// kind[i] and worth[i] for i = 1..n, tunnels is a list of pairs. Return the best total or -1.
function bestTour(n, kind, worth, tunnels) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of tunnels) {
    near[u].push(v);
    near[v].push(u);
  }
  const halves = keepHalves(n, kind, worth, near);
  let best = -1;
  for (const [u, v] of tunnels) best = join(halves[u], halves[v], kind[u], kind[v], worth[u] + worth[v], best);
  return best;
}

const [n, m] = data;
const kind = [0, ...data.slice(2, 2 + n)];
const worth = [0, ...data.slice(2 + n, 2 + 2 * n)];
const tunnels = [];
for (let j = 0; j < m; j++) tunnels.push([data[2 + 2 * n + 2 * j], data[3 + 2 * n + 2 * j]]);
console.log(bestTour(n, kind, worth, tunnels));
