const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// corridors: array of [u, v] pairs.
function fewestWalks(n, corridors, rooms) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of corridors) {
    near[u].push(v);
    near[v].push(u);
  }
  const parent = new Int32Array(n + 1);
  const down = new Int32Array(n + 1);
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const room = order[i];
    for (const other of near[room]) {
      if (other !== parent[room]) {
        parent[other] = room;
        order.push(other);
      }
    }
  }
  const needed = new Uint8Array(n + 1);
  for (const room of rooms) needed[room] = 1;
  let used = 0;
  let longest = 0;
  for (let i = n - 1; i > 0; i--) {
    const room = order[i];
    if (!needed[room]) continue;
    const up = parent[room];
    needed[up] = 1;
    used++;
    longest = Math.max(longest, down[up] + down[room] + 1);
    down[up] = Math.max(down[up], down[room] + 1);
  }
  return 2 * used - longest;
}

const [n, m] = data;
const corridors = [];
for (let i = 0; i < n - 1; i++) corridors.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(fewestWalks(n, corridors, data.slice(2 * n, 2 * n + m)));
