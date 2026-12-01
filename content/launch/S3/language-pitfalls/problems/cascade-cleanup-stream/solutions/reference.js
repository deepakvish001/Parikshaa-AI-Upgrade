// kids[u] is a Set of the ids of the alive children of u. Closing v: delete v from its parent's
// Set (a Set no loop is walking), then walk v's subtree with our own stack: copy the children of u
// onto the stack first, and only then clear kids[u]. No Set changes while a for-of walks it, and
// there is no recursion to overflow the stack on a chain. Every record is closed at most once.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let p = 0;
const n = Number(data[p++]);
let m = Number(data[p++]);
const par = new Int32Array(n + 1);
const alive = new Uint8Array(n + 1).fill(1);
const kids = new Array(n + 1);
for (let i = 0; i <= n; i++) kids[i] = new Set();
for (let i = 1; i <= n; i++) {
  par[i] = Number(data[p++]);
  if (par[i] !== 0) kids[par[i]].add(i);
}
let aliveCount = n;
const out = [];
while (m-- > 0) {
  const t = Number(data[p++]);
  if (t === 2) {
    out.push(aliveCount);
    continue;
  }
  const v = Number(data[p++]);
  if (t === 3) {
    out.push(kids[v].size);
    continue;
  }
  if (!alive[v]) {
    out.push(0);
    continue;
  }
  if (par[v] !== 0) kids[par[v]].delete(v);
  let removed = 0;
  const st = [v];
  while (st.length > 0) {
    const u = st.pop();
    alive[u] = 0;
    removed++;
    for (const c of kids[u]) st.push(c);
    kids[u].clear();
  }
  aliveCount -= removed;
  out.push(removed);
}
process.stdout.write(out.join("\n") + "\n");
