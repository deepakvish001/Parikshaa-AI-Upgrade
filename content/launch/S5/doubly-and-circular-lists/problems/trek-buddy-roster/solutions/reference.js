const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The original cards are nodes 1..n (val[p], nxt[p], bud[p]; 0 = none).
// Make a deep copy as nodes n+1..2n: the k-th card of the list (k = 0 for the head)
// becomes node n + 1 + k. Every arrow of the copy must point into the copy.
function copyRoster(n, head, val, nxt, bud) {
  const newId = new Int32Array(n + 1);
  // Pass 1: give every card the id of its copy; newId is the map old -> copy, 0 -> 0.
  let k = 0;
  for (let p = head; p !== 0; p = nxt[p]) {
    newId[p] = n + 1 + k;
    k++;
  }
  // Pass 2: fill each copy with the value and the translated next and buddy arrows.
  for (let p = head; p !== 0; p = nxt[p]) {
    const copy = newId[p];
    val[copy] = val[p];
    nxt[copy] = newId[nxt[p]];
    bud[copy] = newId[bud[p]];
  }
}

const n = Number(data[0]);
const head = Number(data[1]);
const val = new Int32Array(2 * n + 1);
const nxt = new Int32Array(2 * n + 1);
const bud = new Int32Array(2 * n + 1);
for (let i = 1; i <= n; i++) val[i] = Number(data[1 + i]);
for (let i = 1; i <= n; i++) nxt[i] = Number(data[1 + n + i]);
for (let i = 1; i <= n; i++) bud[i] = Number(data[1 + 2 * n + i]);
copyRoster(n, head, val, nxt, bud);
const q = Number(data[2 + 3 * n]);
let pos = 3 + 3 * n;
const out = [];
for (let i = 0; i < q; i++) {
  const op = data[pos];
  const x = Number(data[pos + 1]);
  if (op === "val") { out.push(val[x]); pos += 2; }
  else if (op === "bud") { out.push(bud[x]); pos += 2; }
  else if (op === "nxt") { out.push(nxt[x]); pos += 2; }
  else if (op === "setval") { val[x] = Number(data[pos + 2]); pos += 3; }
  else { bud[x] = Number(data[pos + 2]); pos += 3; }
}
process.stdout.write(out.length ? out.join("\n") + "\n" : "");
