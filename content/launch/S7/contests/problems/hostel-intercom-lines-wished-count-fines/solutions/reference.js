const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// want[i] and fine[i] are for rooms 1..n (index 0 is unused); corridors is a list of [u, v, w].
function cheapestLines(n, want, fine, corridors) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of corridors) {
    near[u].push([v, w]);
    near[v].push([u, w]);
  }
  const parent = new Int32Array(n + 1);
  const costUp = new Array(n + 1).fill(0);
  const order = [1];
  for (let h = 0; h < order.length; h++) {
    const room = order[h];
    for (const [other, w] of near[room]) {
      if (other === parent[room]) continue;
      parent[other] = room;
      costUp[other] = w;
      order.push(other);
    }
  }
  const base = new Array(n + 1).fill(0);
  const changes = Array.from({ length: n + 1 }, () => []);
  const result = [0, 0];
  for (let h = n - 1; h >= 0; h--) {
    const room = order[h];
    changes[room].sort((a, b) => a - b);
    for (let up = 0; up <= (room > 1 ? 1 : 0); up++) {
      let running = base[room];
      let best = running + fine[room] * Math.abs(up - want[room]);
      let t = 0;
      for (const change of changes[room]) {
        running += change;
        t++;
        best = Math.min(best, running + fine[room] * Math.abs(t + up - want[room]));
      }
      result[up] = best;
    }
    if (room > 1) {
      base[parent[room]] += result[0];
      changes[parent[room]].push(result[1] + costUp[room] - result[0]);
    }
  }
  return result[0];
}

const n = data[0];
const want = [0, ...data.slice(1, n + 1)];
const fine = [0, ...data.slice(n + 1, 2 * n + 1)];
const corridors = [];
for (let i = 2 * n + 1; i + 2 < data.length; i += 3) corridors.push([data[i], data[i + 1], data[i + 2]]);
console.log(String(cheapestLines(n, want, fine, corridors)));
