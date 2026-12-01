const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the order after order i (0 = none); orders are 1..n, and 1 <= k <= n.
// Slot n + 1 is a dummy in front of the first order, so removing the first order needs no special case.
function removeKthFromEnd(nxt, head, k) {
  const dummy = nxt.length - 1;
  nxt[dummy] = head;
  let lead = dummy, trail = dummy;
  // Open a gap of k between trail and lead.
  for (let i = 0; i < k; i++) lead = nxt[lead];
  // Stop when lead is ON the last order: then trail is just before the k-th from the end.
  while (nxt[lead] !== 0) {
    trail = nxt[trail];
    lead = nxt[lead];
  }
  nxt[trail] = nxt[nxt[trail]];
  return nxt[dummy];
}

let p = 0;
const t = data[p++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = data[p++];
  let head = data[p++];
  const k = data[p++];
  const val = new Int32Array(n + 2), nxt = new Int32Array(n + 2);
  for (let i = 1; i <= n; i++) val[i] = data[p++];
  for (let i = 1; i <= n; i++) nxt[i] = data[p++];
  head = removeKthFromEnd(nxt, head, k);
  const line = [];
  for (let cur = head; cur !== 0; cur = nxt[cur]) line.push(val[cur]);
  out.push(line.length > 0 ? line.join(" ") : "empty");
}
process.stdout.write(out.join("\n") + "\n");
