const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const mergeEnds = (a, b) => [
  a[0] + b[0],
  Math.min(a[0] + b[1], a[1] + b[0]),
  Math.min(a[0] + b[2], a[1] + b[1], a[2] + b[0]),
];

// lanes holds [u, v, w]. Return the smallest total length.
function shortestRound(n, lanes) {
  const near = Array.from({ length: n + 1 }, () => []);
  let total = 0;
  for (const [u, v, w] of lanes) {
    near[u].push([v, w]);
    near[v].push([u, w]);
    total += w;
  }
  const depth = new Int32Array(n + 1).fill(-1);
  const parent = new Int32Array(n + 1), up = new Int32Array(n + 1), at = new Int32Array(n + 1);
  const looped = new Uint8Array(n + 1);
  const loops = Array.from({ length: n + 1 }, () => []);
  const order = [1], stack = [1];
  depth[1] = 0;
  while (stack.length) {
    const v = stack[stack.length - 1];
    if (at[v] === near[v].length) {
      stack.pop();
      continue;
    }
    const [u, w] = near[v][at[v]++];
    if (depth[u] < 0) {
      depth[u] = depth[v] + 1;
      parent[u] = v;
      up[u] = w;
      order.push(u);
      stack.push(u);
    } else if (u !== parent[v] && depth[u] < depth[v]) {
      const chain = [];
      for (let x = v; x !== u; x = parent[x]) {
        chain.push(x);
        looped[x] = 1;
      }
      chain.reverse();
      loops[u].push([chain, w]);
    }
  }
  const best = Array.from({ length: n + 1 }, () => [0, 0, 0]);
  const odd = near.map((list) => list.length & 1);
  const children = Array.from({ length: n + 1 }, () => []);
  for (let i = 1; i < n; i++) if (!looped[order[i]]) children[parent[order[i]]].push(order[i]);
  for (let i = n - 1; i >= 0; i--) {
    const v = order[i];
    let here = best[v];
    for (const c of children[v]) {
      here = mergeEnds(here, best[c].map((x, k) => x + ((odd[c] + k) & 1 ? up[c] : 0)));
      odd[v] ^= odd[c];
    }
    for (const [chain, closing] of loops[v]) {
      let state = [0, Infinity, Infinity, up[chain[0]], Infinity, Infinity];
      for (let j = 0; j < chain.length; j++) {
        const x = chain[j];
        const w = j + 1 < chain.length ? up[chain[j + 1]] : closing;
        const now = [Infinity, Infinity, Infinity, Infinity, Infinity, Infinity];
        for (let bit = 0; bit < 2; bit++)
          for (let used = 0; used < 3; used++) {
            const cost = state[bit * 3 + used];
            if (cost === Infinity) continue;
            for (let k = 0; k + used < 3; k++) {
              const turned = bit ^ odd[x] ^ (k & 1);
              const value = cost + best[x][k] + (turned ? w : 0);
              const slot = turned * 3 + used + k;
              if (value < now[slot]) now[slot] = value;
            }
          }
        state = now;
        odd[v] ^= odd[x];
      }
      here = mergeEnds(here, [0, 1, 2].map((k) => Math.min(state[k], state[3 + k])));
    }
    best[v] = here;
  }
  return total + best[1][2];
}

const [n, m] = data;
const lanes = [];
for (let i = 0; i < m; i++) lanes.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(shortestRound(n, lanes));
