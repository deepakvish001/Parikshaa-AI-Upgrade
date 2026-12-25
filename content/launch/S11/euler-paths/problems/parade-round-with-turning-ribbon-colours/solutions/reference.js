const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// lanes[i] = [a, b, colour] is lane i + 1. Return the lane numbers of a round, or [].
function alternatingRound(n, lanes) {
  const m = lanes.length;
  const red = Array.from({ length: n + 1 }, () => []);
  const blue = Array.from({ length: n + 1 }, () => []);
  lanes.forEach(([a, b, colour], i) => {
    const side = colour === "R" ? red : blue;
    side[a].push(2 * i);
    side[b].push(2 * i + 1);
  });
  const mate = new Int32Array(2 * m);
  const root = Int32Array.from({ length: m }, (_, i) => i);
  const find = (x) => {
    while (root[x] !== x) x = root[x] = root[root[x]];
    return x;
  };
  for (let v = 1; v <= n; v++) {
    if (red[v].length !== blue[v].length) return [];
    for (let k = 0; k < red[v].length; k++) {
      const r = red[v][k], b = blue[v][k];
      mate[r] = b;
      mate[b] = r;
      const x = find(r >> 1);
      root[x] = find(b >> 1);
    }
  }
  for (let v = 1; v <= n; v++)
    for (let k = 1; k < red[v].length; k++) {
      const first = red[v][0], r = red[v][k];
      const x = find(r >> 1), y = find(first >> 1);
      if (x !== y) {
        const partner = mate[first], other = mate[r];
        mate[first] = other;
        mate[other] = first;
        mate[r] = partner;
        mate[partner] = r;
        root[x] = y;
      }
    }
  const home = find(0);
  for (let i = 0; i < m; i++) if (find(i) !== home) return [];
  const order = [];
  let end = 0;
  do {
    order.push((end >> 1) + 1);
    end = mate[end ^ 1];
  } while (end !== 0);
  return order;
}

const n = Number(data[0]), m = Number(data[1]);
const lanes = [];
for (let i = 0; i < m; i++) lanes.push([Number(data[2 + 3 * i]), Number(data[3 + 3 * i]), data[4 + 3 * i]]);
const order = alternatingRound(n, lanes);
console.log(order.length ? "YES\n" + order.join(" ") : "NO");
