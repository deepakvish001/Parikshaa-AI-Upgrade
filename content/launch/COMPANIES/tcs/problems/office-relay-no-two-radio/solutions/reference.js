const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// links holds [u, v, t]. Return the fewest hops from 1 to n, or -1.
function fewestHops(n, links) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, t] of links) {
    near[u].push([v, t]);
    near[v].push([u, t]);
  }
  const dist = new Int32Array(2 * n + 2).fill(-1);
  dist[2] = 0;
  const order = [2];
  for (let at = 0; at < order.length; at++) {
    const state = order[at];
    const here = state >> 1;
    const last = state & 1;
    if (here === n) return dist[state];
    for (const [other, t] of near[here]) {
      const nxt = 2 * other + t;
      if (!(last && t) && dist[nxt] < 0) {
        dist[nxt] = dist[state] + 1;
        order.push(nxt);
      }
    }
  }
  return -1;
}

const links = [];
for (let i = 0; i < data[1]; i++) links.push([data[2 + 3 * i], data[3 + 3 * i], data[4 + 3 * i]]);
console.log(String(fewestHops(data[0], links)));
