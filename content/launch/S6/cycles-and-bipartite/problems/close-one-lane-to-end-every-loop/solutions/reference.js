const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function acyclicWithout(n, adj, indeg, lanes, skip) {
  const left = indeg.slice();
  if (skip) left[lanes[skip - 1][1]]--;
  const ready = [];
  for (let v = 1; v <= n; v++) if (!left[v]) ready.push(v);
  let done = 0;
  while (ready.length) {
    const u = ready.pop();
    done++;
    for (const [v, i] of adj[u]) if (i !== skip && --left[v] === 0) ready.push(v);
  }
  return done === n;
}

function findLoop(n, adj) {
  const color = new Uint8Array(n + 1);
  const parent = new Int32Array(n + 1);
  const into = new Int32Array(n + 1);
  const used = new Int32Array(n + 1);
  for (let s = 1; s <= n; s++) {
    if (color[s]) continue;
    color[s] = 1;
    const stack = [s];
    while (stack.length) {
      let u = stack[stack.length - 1];
      if (used[u] === adj[u].length) {
        color[u] = 2;
        stack.pop();
        continue;
      }
      const [v, i] = adj[u][used[u]++];
      if (color[v] === 0) {
        color[v] = 1;
        parent[v] = u;
        into[v] = i;
        stack.push(v);
      } else if (color[v] === 1) {
        const loop = [i];
        for (; u !== v; u = parent[u]) loop.push(into[u]);
        return loop;
      }
    }
  }
  return [];
}

// lane i (from 1) is lanes[i - 1].
function laneToClose(n, lanes) {
  const adj = Array.from({ length: n + 1 }, () => []);
  const indeg = new Int32Array(n + 1);
  lanes.forEach(([u, v], k) => {
    adj[u].push([v, k + 1]);
    indeg[v]++;
  });
  const loop = findLoop(n, adj);
  if (!loop.length) return 0;
  loop.sort((x, y) => x - y);
  for (const i of loop) if (acyclicWithout(n, adj, indeg, lanes, i)) return i;
  return -1;
}

const n = data[0];
const lanes = [];
for (let i = 0; i < data[1]; i++) lanes.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(laneToClose(n, lanes));
