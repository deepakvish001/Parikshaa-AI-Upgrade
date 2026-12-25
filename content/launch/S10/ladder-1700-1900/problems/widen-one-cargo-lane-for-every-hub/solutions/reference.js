const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestArrivals(a, lanes) {
  const n = a.length;
  const near = Array.from({ length: n }, () => []);
  for (const [u, v, c] of lanes) {
    near[u - 1].push([v - 1, c]);
    near[v - 1].push([u - 1, c]);
  }
  const parent = new Int32Array(n).fill(-1);
  const room = new Array(n).fill(0);
  const order = [0];
  for (let k = 0; k < order.length; k++) {
    const v = order[k];
    for (const [to, c] of near[v])
      if (to !== parent[v]) {
        parent[to] = v;
        room[to] = c;
        order.push(to);
      }
  }
  const through = (waiting, deeper, cap) => (waiting > cap ? waiting - cap : Math.min(deeper, cap - waiting));
  const total = a.slice();
  const first = new Array(n).fill(0);
  const second = new Array(n).fill(0);
  const who = new Int32Array(n).fill(-1);
  const offer = (v, child, gain) => {
    if (gain > first[v]) {
      second[v] = first[v];
      first[v] = gain;
      who[v] = child;
    } else if (gain > second[v]) second[v] = gain;
  };
  for (let k = n - 1; k > 0; k--) {
    const v = order[k];
    const p = parent[v];
    total[p] += Math.min(total[v], room[v]);
    offer(p, v, through(total[v], first[v], room[v]));
  }
  for (let k = 1; k < n; k++) {
    const v = order[k];
    const p = parent[v];
    const cap = room[v];
    const behind = total[p] - Math.min(total[v], cap);
    const other = who[p] === v ? second[p] : first[p];
    total[v] += Math.min(behind, cap);
    offer(v, p, through(behind, other, cap));
  }
  return total.map((x, v) => x + first[v]);
}

const n = data[0];
const lanes = [];
for (let k = 0; k < n - 1; k++) lanes.push(data.slice(n + 1 + 3 * k, n + 4 + 3 * k));
console.log(bestArrivals(data.slice(1, n + 1), lanes).join(" "));
