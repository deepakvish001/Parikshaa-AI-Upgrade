const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function leastTurn(ring) {
  let i = 0, j = 1, k = 0;
  const m = ring.length;
  while (i < m && j < m && k < m) {
    const a = ring[(i + k) % m], b = ring[(j + k) % m];
    if (a === b) {
      k++;
      continue;
    }
    if (a > b) i += k + 1;
    else j += k + 1;
    if (i === j) j++;
    k = 0;
  }
  return m ? Math.min(i, j) : 0;
}

function smallestName(n, adj, known) {
  const number = (key) => {
    if (!known.has(key)) known.set(key, known.size);
    return known.get(key);
  };
  const left = adj.map((a) => a.length);
  let layer = [];
  for (let v = 1; v <= n; v++) if (left[v] <= 1) layer.push(v);
  let remain = n, best = Infinity;
  while (remain > 2) {
    remain -= layer.length;
    const following = [];
    for (const v of layer) for (const u of adj[v]) if (--left[u] === 1) following.push(u);
    layer = following;
  }
  for (const root of layer) {
    const above = new Int32Array(n + 1), order = [root], name = new Int32Array(n + 1);
    for (let i = 0; i < order.length; i++) {
      const v = order[i];
      for (const u of adj[v])
        if (u !== above[v]) {
          above[u] = v;
          order.push(u);
        }
    }
    for (let i = n - 1; i > 0; i--) {
      const v = order[i], d = adj[v].length, at = adj[v].indexOf(above[v]);
      let kids = "";
      for (let s = 1; s < d; s++) kids += name[adj[v][(at + s) % d]] + ",";
      name[v] = number(kids);
    }
    const ring = adj[root].map((u) => name[u]);
    const turn = leastTurn(ring);
    best = Math.min(best, number("*" + ring.slice(turn).concat(ring.slice(0, turn)).join(",")));
  }
  return best;
}

function sameDrawing(n, first, second) {
  const known = new Map();
  const one = smallestName(n, first, known);
  const two = smallestName(n, second, known);
  return one === two;
}

let at = 0;
const answers = [];
for (let t = data[at++]; t > 0; t--) {
  const n = data[at++];
  const two = [0, 1].map(() => {
    const adj = [[]];
    for (let v = 1; v <= n; v++) {
      const d = data[at++];
      adj.push(data.slice(at, at + d));
      at += d;
    }
    return adj;
  });
  answers.push(sameDrawing(n, two[0], two[1]) ? "YES" : "NO");
}
console.log(answers.join("\n"));
