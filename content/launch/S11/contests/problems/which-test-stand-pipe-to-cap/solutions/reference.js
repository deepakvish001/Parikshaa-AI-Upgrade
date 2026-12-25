const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pipes[i] = [u, v]. Return the numbers of the pipes that can be capped, in increasing order.
function cappablePipes(n, pipes) {
  const m = pipes.length;
  const head = new Int32Array(n + 1).fill(-1);
  const next = new Int32Array(2 * m);
  const deg = new Int32Array(n + 1);
  for (let i = 0; i < 2 * m; i++) {
    const a = pipes[i >> 1][i & 1];
    next[i] = head[a];
    head[a] = i;
    deg[a]++;
  }
  const tin = new Int32Array(n + 1), low = new Int32Array(n + 1), part = new Int32Array(n + 1);
  const size = new Int32Array(n + 1), stack = new Int32Array(n + 1), via = new Int32Array(n + 1);
  const bridge = new Uint8Array(m);
  let timer = 0, parts = 0;
  for (let root = 1; root <= n; root++) {
    if (tin[root] || !deg[root]) continue;
    parts++;
    let total = 0, top = 0;
    tin[root] = low[root] = ++timer;
    stack[0] = root;
    via[root] = -1;
    while (top >= 0) {
      const x = stack[top];
      const a = head[x];
      if (a >= 0) {
        head[x] = next[a];
        const e = a >> 1, y = pipes[e][1 - (a & 1)];
        if (e === via[x]) continue;
        if (tin[y]) low[x] = Math.min(low[x], tin[y]);
        else {
          tin[y] = low[y] = ++timer;
          via[y] = e;
          stack[++top] = y;
        }
      } else {
        top--;
        part[x] = parts;
        total += deg[x];
        if (top >= 0) {
          const p = stack[top];
          low[p] = Math.min(low[p], low[x]);
          bridge[via[x]] = low[x] > tin[p] ? 1 : 0;
        }
      }
    }
    size[parts] = total / 2;
  }
  let odd = 0;
  for (let x = 1; x <= n; x++) odd += deg[x] % 2;
  const good = [];
  for (let i = 0; i < m; i++) {
    const [u, v] = pipes[i];
    let left = odd;
    if (u !== v) left += (deg[u] % 2 ? -1 : 1) + (deg[v] % 2 ? -1 : 1);
    const joined = parts === 1 ? !bridge[i] || deg[u] === 1 || deg[v] === 1 : parts === 2 && size[part[u]] === 1;
    if (joined && left <= 2) good.push(i + 1);
  }
  return good;
}

const [n, m] = data;
const pipes = [];
for (let i = 0; i < m; i++) pipes.push([data[2 + 2 * i], data[3 + 2 * i]]);
const good = cappablePipes(n, pipes);
console.log(good.length);
if (good.length) console.log(good.join(" "));
