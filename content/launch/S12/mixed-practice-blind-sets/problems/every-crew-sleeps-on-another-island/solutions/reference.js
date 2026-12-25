const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// channels is a list of [u, v, w]. Return the smallest total fuel.
function minFuel(n, channels) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of channels) {
    near[u].push([v, w]);
    near[v].push([u, w]);
  }
  const parent = new Int32Array(n + 1);
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const x = order[i];
    for (const [y] of near[x]) {
      if (y !== parent[x]) {
        parent[y] = x;
        order.push(y);
      }
    }
  }
  const done = new Array(n + 1).fill(0);
  const openCost = new Array(n + 1).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    const x = order[i];
    let total = 0, loose = 0, extra = Infinity;
    for (const [y, w] of near[x]) {
      if (y === parent[x]) continue;
      const skip = done[y];
      const take = w + Math.min(done[y], openCost[y]);
      total += Math.min(skip, take);
      extra = Math.min(extra, take - skip);
      loose += skip;
    }
    done[x] = x !== 1 && extra === Infinity ? Infinity : total + Math.max(extra, 0);
    openCost[x] = loose;
  }
  return 2 * done[1];
}

const n = data[0];
const channels = [];
for (let i = 0; i < n - 1; i++) channels.push(data.slice(1 + 3 * i, 4 + 3 * i));
console.log(String(minFuel(n, channels)));
