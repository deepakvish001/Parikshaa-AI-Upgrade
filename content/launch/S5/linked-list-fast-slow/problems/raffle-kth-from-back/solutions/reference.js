const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the person behind person i (0 = none); people are 1..n.
// Returns the k-th person from the back, or 0 if the line has fewer than k people.
function kthFromEnd(nxt, head, k) {
  let lead = head;
  // Open a gap of k: move lead k people back. If lead runs out first, the line is too short.
  for (let i = 0; i < k; i++) {
    if (lead === 0) return 0;
    lead = nxt[lead];
  }
  // Move both at the same speed; the gap of k never changes.
  let trail = head;
  while (lead !== 0) {
    trail = nxt[trail];
    lead = nxt[lead];
  }
  return trail;
}

let p = 0;
const t = data[p++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = data[p++];
  const head = data[p++];
  const k = data[p++];
  const val = new Int32Array(n + 1), nxt = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) val[i] = data[p++];
  for (let i = 1; i <= n; i++) nxt[i] = data[p++];
  const who = kthFromEnd(nxt, head, k);
  out.push(who !== 0 ? String(val[who]) : "none");
}
process.stdout.write(out.join("\n") + "\n");
