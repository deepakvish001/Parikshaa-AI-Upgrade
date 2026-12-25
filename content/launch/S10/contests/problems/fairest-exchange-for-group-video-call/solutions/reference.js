const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] and weight[i] describe the cable of exchange i (i >= 2). Return [host, delay] per call.
function relaySpots(parent, weight, calls) {
  const n = parent.length - 1;
  const up = [new Int32Array(n + 1).fill(1)];
  const depth = new Int32Array(n + 1);
  const root = new Array(n + 1).fill(0);
  for (let i = 2; i <= n; i++) {
    up[0][i] = parent[i];
    root[i] = root[parent[i]] + weight[i];
    depth[i] = depth[parent[i]] + 1;
  }
  for (let j = 1; j < 16; j++) up.push(up[j - 1].map((v) => up[j - 1][v]));
  const dist = (u, v) => {
    let a = u;
    let b = v;
    if (depth[a] < depth[b]) [a, b] = [b, a];
    for (let j = 0, extra = depth[a] - depth[b]; extra > 0; j++, extra >>= 1) if (extra & 1) a = up[j][a];
    if (a !== b) {
      for (let j = 15; j >= 0; j--) {
        if (up[j][a] !== up[j][b]) {
          a = up[j][a];
          b = up[j][b];
        }
      }
      a = up[0][a];
    }
    return root[u] + root[v] - 2 * root[a];
  };
  const farthest = (from, users) => {
    let best = from;
    let far = 0;
    for (const user of users) {
      const d = dist(from, user);
      if (d > far) {
        far = d;
        best = user;
      }
    }
    return [best, far];
  };
  return calls.map((users) => {
    let [a] = farthest(users[0], users);
    let [b, total] = farthest(a, users);
    if (root[a] < root[b]) [a, b] = [b, a];
    let x = a;
    for (let j = 15; j >= 0; j--) if (2 * (root[a] - root[up[j][x]]) <= total) x = up[j][x];
    let host = x;
    let delay = Math.max(root[a] - root[x], total - (root[a] - root[x]));
    const above = up[0][x];
    const other = Math.max(root[a] - root[above], total - (root[a] - root[above]));
    if (other <= delay) {
      host = above;
      delay = other;
    }
    return [host, delay];
  });
}

let at = 0;
const n = data[at++];
const parent = [0, 1];
const weight = [0, 0];
for (let i = 2; i <= n; i++) {
  parent.push(data[at++]);
  weight.push(data[at++]);
}
const q = data[at++];
const calls = [];
for (let c = 0; c < q; c++) {
  const k = data[at++];
  calls.push(data.slice(at, at + k));
  at += k;
}
console.log(relaySpots(parent, weight, calls).map((pair) => pair.join(" ")).join("\n"));
