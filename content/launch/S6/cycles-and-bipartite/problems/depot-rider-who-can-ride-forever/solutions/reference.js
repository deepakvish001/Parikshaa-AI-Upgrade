const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function canRideForever(n, lanes) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of lanes) adj[u].push(v);
  const color = new Uint8Array(n + 1);
  const used = new Int32Array(n + 1);
  const stack = [1];
  color[1] = 1;
  while (stack.length) {
    const u = stack[stack.length - 1];
    if (used[u] < adj[u].length) {
      const v = adj[u][used[u]++];
      if (color[v] === 1) return true;
      if (color[v] === 0) {
        color[v] = 1;
        stack.push(v);
      }
    } else {
      color[u] = 2;
      stack.pop();
    }
  }
  return false;
}

const n = data[0];
const lanes = [];
for (let i = 0; i < data[1]; i++) lanes.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(canRideForever(n, lanes) ? "FOREVER" : "ENDS");
