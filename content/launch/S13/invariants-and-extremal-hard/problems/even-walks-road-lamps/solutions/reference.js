const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// roads is an array of [u, v], clubs are 1..n. Return the smallest lamp string.
function smallestLamps(n, roads, s) {
  const m = roads.length;
  const link = Array.from({ length: n + 1 }, (_, v) => v);
  const top = (v) => {
    while (link[v] !== v) v = link[v] = link[link[v]];
    return v;
  };
  const near = Array.from({ length: n + 1 }, () => []);
  const inForest = new Uint8Array(m);
  for (let i = m - 1; i >= 0; i--) {
    const [u, v] = roads[i];
    const a = top(u), b = top(v);
    if (a !== b) {
      link[a] = b;
      inForest[i] = 1;
      near[u].push([v, i]);
      near[v].push([u, i]);
    }
  }
  const part = new Int32Array(n + 1), side = new Int32Array(n + 1);
  const above = new Int32Array(n + 1), road = new Int32Array(n + 1).fill(-1);
  const order = [];
  for (let root = 1; root <= n; root++) {
    if (part[root]) continue;
    part[root] = root;
    let head = order.length;
    order.push(root);
    for (; head < order.length; head++) {
      const v = order[head];
      for (const [w, i] of near[v]) {
        if (part[w]) continue;
        part[w] = root;
        side[w] = 1 - side[v];
        above[w] = v;
        road[w] = i;
        order.push(w);
      }
    }
  }
  const extra = new Int32Array(n + 1), oddClub = new Uint8Array(n + 1), oddPart = new Uint8Array(n + 1);
  roads.forEach(([u, v], i) => {
    if (!inForest[i] && side[u] === side[v]) extra[part[u]] = i;
    if (s[i] === "1") {
      oddClub[u] ^= 1;
      oddClub[v] ^= 1;
      oddPart[part[u]] ^= 1;
    }
  });
  const lamps = new Uint8Array(m);
  const settle = () => {
    const left = oddClub.slice();
    for (let j = n - 1; j >= 0; j--) {
      const v = order[j];
      if (road[v] < 0) continue;
      lamps[road[v]] = left[v];
      left[above[v]] ^= left[v];
    }
  };
  settle();
  for (let i = 0; i < m; i++) if (lamps[i]) oddPart[part[roads[i][0]]] ^= 1;
  for (let root = 1; root <= n; root++) {
    if (!oddPart[root]) continue;
    const i = extra[root];
    lamps[i] = 1;
    oddClub[roads[i][0]] ^= 1;
    oddClub[roads[i][1]] ^= 1;
  }
  settle();
  return lamps.join("");
}

const n = Number(data[0]), m = Number(data[1]);
const roads = [];
for (let i = 0; i < m; i++) roads.push([Number(data[2 + 2 * i]), Number(data[3 + 2 * i])]);
console.log(smallestLamps(n, roads, data[2 + 2 * m]));
