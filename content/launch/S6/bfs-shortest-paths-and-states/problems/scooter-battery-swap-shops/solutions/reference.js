const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the fewest minutes from corner 1 to corner n with a battery of b units, or -1.
function fewestMinutes(n, lanes, shops, b) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [x, y] of lanes) {
    adj[x].push(y);
    adj[y].push(x);
  }
  const shop = new Uint8Array(n + 1);
  for (const s of shops) shop[s] = 1;
  const w = b + 1;
  const d = new Int32Array((n + 1) * w).fill(-1);
  d[w + b] = 0;
  const queue = [w + b];
  for (let at = 0; at < queue.length; at++) {
    const state = queue[at];
    const u = Math.floor(state / w);
    const units = state % w;
    if (u === n) return d[state];
    const go = (next) => {
      if (d[next] < 0) {
        d[next] = d[state] + 1;
        queue.push(next);
      }
    };
    if (units > 0) for (const v of adj[u]) go(v * w + units - 1);
    if (shop[u]) go(u * w + b);
  }
  return -1;
}

const [n, m, k, b] = data;
const shops = data.slice(4, 4 + k);
const lanes = [];
for (let i = 0; i < m; i++) lanes.push([data[4 + k + 2 * i], data[5 + k + 2 * i]]);
console.log(fewestMinutes(n, lanes, shops, b));
