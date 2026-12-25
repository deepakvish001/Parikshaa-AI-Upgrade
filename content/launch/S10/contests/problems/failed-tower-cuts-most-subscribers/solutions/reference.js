const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// s[i - 1] and fibre[i - 1] belong to tower i. Return [tower, subscribers who lose service].
function worstTower(n, s, fibre, links) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of links) {
    adj[u].push(v);
    adj[v].push(u);
  }
  for (let i = 1; i <= n; i++) {
    if (fibre[i - 1] === "1") {
      adj[0].push(i);
      adj[i].push(0);
    }
  }
  const disc = new Int32Array(n + 1);
  const low = new Int32Array(n + 1);
  const parent = new Int32Array(n + 1).fill(-1);
  const pointer = new Int32Array(n + 1);
  const below = [0, ...s];
  const loss = [0, ...s];
  let clock = 1;
  disc[0] = low[0] = 1;
  const stack = [0];
  while (stack.length > 0) {
    const v = stack[stack.length - 1];
    if (pointer[v] < adj[v].length) {
      const w = adj[v][pointer[v]++];
      if (!disc[w]) {
        disc[w] = low[w] = ++clock;
        parent[w] = v;
        stack.push(w);
      } else if (w !== parent[v] && disc[w] < low[v]) {
        low[v] = disc[w];
      }
    } else {
      stack.pop();
      const p = parent[v];
      if (p >= 0) {
        low[p] = Math.min(low[p], low[v]);
        below[p] += below[v];
        if (p && low[v] >= disc[p]) loss[p] += below[v];
      }
    }
  }
  let best = 1;
  for (let i = 2; i <= n; i++) if (loss[i] > loss[best]) best = i;
  return [best, loss[best]];
}

const n = Number(data[0]);
const m = Number(data[1]);
const s = data.slice(2, n + 2).map(Number);
const links = [];
for (let i = 0; i < m; i++) links.push([Number(data[n + 3 + 2 * i]), Number(data[n + 4 + 2 * i])]);
console.log(worstTower(n, s, data[n + 2], links).join(" "));
