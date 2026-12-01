const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the next node of node i; node 0 is null.
// The last slot of nxt is a spare node: a dummy in front of the head.
function deleteAt(nxt, head, p) {
  const dummy = nxt.length - 1;
  nxt[dummy] = head;
  let prev = dummy;
  // Walk p - 1 steps: prev stops on the node just before position p.
  for (let s = 0; s < p - 1; s++) prev = nxt[prev];
  const gone = nxt[prev];
  nxt[prev] = nxt[gone];
  return nxt[dummy];
}

let pos = 0;
const t = data[pos++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = data[pos++];
  const q = data[pos++];
  const val = new Int32Array(n + 2), nxt = new Int32Array(n + 2);
  for (let i = 1; i <= n; i++) {
    val[i] = data[pos++];
    nxt[i] = i < n ? i + 1 : 0;
  }
  let head = 1;
  for (let j = 0; j < q; j++) head = deleteAt(nxt, head, data[pos++]);
  if (head === 0) {
    out.push("EMPTY");
    continue;
  }
  const line = [];
  for (let cur = head; cur !== 0; cur = nxt[cur]) line.push(val[cur]);
  out.push(line.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
