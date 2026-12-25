const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// tracks holds pairs [u, v]. Return the safe junctions in increasing order.
function safeJunctions(n, tracks) {
  const left = new Int32Array(n + 1);
  const back = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of tracks) {
    left[u]++;
    back[v].push(u);
  }
  const order = [];
  for (let j = 1; j <= n; j++) if (left[j] === 0) order.push(j);
  for (let first = 0; first < order.length; first++) {
    for (const u of back[order[first]]) {
      left[u]--;
      if (left[u] === 0) order.push(u);
    }
  }
  const found = [];
  for (let j = 1; j <= n; j++) if (left[j] === 0) found.push(j);
  return found;
}

const [n, m] = data;
const tracks = [];
for (let i = 0; i < m; i++) tracks.push([data[2 + 2 * i], data[3 + 2 * i]]);
const found = safeJunctions(n, tracks);
console.log(found.length);
console.log(found.join(" "));
