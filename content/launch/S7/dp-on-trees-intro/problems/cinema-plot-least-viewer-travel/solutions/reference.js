const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i], length[i] for i = 2..n; viewers[i], plot[i] for i = 1..n. Return [village, cost].
function cinemaSpot(n, parent, length, viewers, plot) {
  const size = viewers.slice();
  const cost = new Array(n + 1).fill(0);
  for (let v = n; v >= 2; v--) size[parent[v]] += size[v];
  for (let v = 2; v <= n; v++) cost[1] += size[v] * length[v];
  for (let v = 2; v <= n; v++) cost[v] = cost[parent[v]] + length[v] * (size[1] - 2 * size[v]);
  let best = 0;
  for (let v = 1; v <= n; v++) if (plot[v] === 1 && (best === 0 || cost[v] < cost[best])) best = v;
  return [best, cost[best]];
}

const n = data[0];
const viewers = [0, ...data.slice(1, 1 + n)];
const plot = [0, ...data.slice(1 + n, 1 + 2 * n)];
const parent = [0, 0, ...data.slice(1 + 2 * n, 3 * n)];
const length = [0, 0, ...data.slice(3 * n)];
console.log(cinemaSpot(n, parent, length, viewers, plot).join(" "));
