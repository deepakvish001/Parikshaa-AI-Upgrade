const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// corridors is an array of [a, b]. Return the critical rooms in increasing order.
function criticalRooms(n, corridors) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [a, b] of corridors) {
    near[a].push(b);
    near[b].push(a);
  }
  const num = new Int32Array(n + 1);
  const low = new Int32Array(n + 1);
  const at = new Int32Array(n + 1);
  const critical = new Array(n + 1).fill(false);
  const stack = [1];
  let clock = 1;
  let rootChildren = 0;
  num[1] = low[1] = 1;
  while (stack.length > 0) {
    const u = stack[stack.length - 1];
    if (at[u] < near[u].length) {
      const v = near[u][at[u]++];
      if (num[v] === 0) {
        num[v] = low[v] = ++clock;
        stack.push(v);
      } else if (stack.length < 2 || v !== stack[stack.length - 2]) {
        low[u] = Math.min(low[u], num[v]);
      }
    } else {
      stack.pop();
      if (stack.length > 0) {
        const p = stack[stack.length - 1];
        low[p] = Math.min(low[p], low[u]);
        if (p === 1) rootChildren++;
        else if (low[u] >= num[p]) critical[p] = true;
      }
    }
  }
  critical[1] = rootChildren >= 2;
  const answer = [];
  for (let u = 1; u <= n; u++) if (critical[u]) answer.push(u);
  return answer;
}

const n = data[0];
const m = data[1];
const corridors = [];
for (let i = 0; i < m; i++) corridors.push([data[2 + 2 * i], data[3 + 2 * i]]);
const answer = criticalRooms(n, corridors);
console.log([answer.length, ...answer].join(" "));
