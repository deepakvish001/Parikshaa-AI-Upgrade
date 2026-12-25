const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function unvisitedFrom(skip, x) {
  while (skip[x] !== x) x = skip[x] = skip[skip[x]];
  return x;
}

function refresh(tree, node) {
  for (node >>= 1; node > 0; node >>= 1) tree[node] = Math.max(tree[2 * node], tree[2 * node + 1]);
}
// The drum of village i is heard in l[i]..r[i] (index 0 is not used). Return [parties, biggest].
function drumGroups(n, l, r) {
  const skip = new Int32Array(n + 2), finished = [], work = [];
  for (let x = 0; x < n + 2; x++) skip[x] = x;
  for (let start = 1; start <= n; start++) {
    if (unvisitedFrom(skip, start) !== start) continue;
    skip[start] = start + 1;
    work.push(start);
    while (work.length) {
      const u = work[work.length - 1];
      const v = unvisitedFrom(skip, l[u]);
      if (v <= r[u]) {
        skip[v] = v + 1;
        work.push(v);
      } else {
        finished.push(work.pop());
      }
    }
  }
  const upto = new Int32Array(n + 1), at = new Int32Array(n + 1), byLeft = new Int32Array(n), place = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) upto[l[i]]++;
  for (let x = 1; x <= n; x++) upto[x] += upto[x - 1];
  for (let i = 1; i <= n; i++) {
    const p = upto[l[i] - 1] + at[l[i]]++;
    byLeft[p] = i;
    place[i] = p;
  }
  let leaves = 1;
  while (leaves < n) leaves *= 2;
  const tree = new Int32Array(2 * leaves);
  for (let p = 0; p < n; p++) tree[leaves + p] = r[byLeft[p]];
  for (let node = leaves - 1; node > 0; node--) tree[node] = Math.max(tree[2 * node], tree[2 * node + 1]);
  const taken = new Uint8Array(n + 1);
  let parties = 0, biggest = 0;
  for (let k = n - 1; k >= 0; k--) {
    const start = finished[k];
    if (taken[start]) continue;
    taken[start] = 1;
    tree[leaves + place[start]] = 0;
    refresh(tree, leaves + place[start]);
    parties++;
    let size = 0;
    const todo = [start];
    while (todo.length) {
      const x = todo.pop();
      size++;
      while (tree[1] >= x) {
        let node = 1;
        while (node < leaves) {
          node *= 2;
          if (tree[node] < x) node++;
        }
        if (node - leaves >= upto[x]) break;
        const i = byLeft[node - leaves];
        taken[i] = 1;
        tree[node] = 0;
        refresh(tree, node);
        todo.push(i);
      }
    }
    biggest = Math.max(biggest, size);
  }
  return [parties, biggest];
}

const n = data[0];
const l = new Int32Array(n + 1), r = new Int32Array(n + 1);
for (let i = 1; i <= n; i++) {
  l[i] = data[2 * i - 1];
  r[i] = data[2 * i];
}
console.log(drumGroups(n, l, r).join(" "));
