const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the stop after stop i on the morning route (0 = none). Turn every arrow around
// and return the new first stop.
function reverseRoute(nxt, head) {
  let prev = 0, cur = head;
  while (cur !== 0) {
    const after = nxt[cur]; // save the rest of the route before this arrow is turned
    nxt[cur] = prev;
    prev = cur;
    cur = after;
  }
  return prev;
}

let pos = 0;
const t = data[pos++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = data[pos++];
  let head = data[pos++];
  const v = new Int32Array(n + 1), nxt = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) v[i] = data[pos++];
  for (let i = 1; i <= n; i++) nxt[i] = data[pos++];
  head = reverseRoute(nxt, head);
  const line = [];
  for (let cur = head; cur !== 0; cur = nxt[cur]) line.push(v[cur]);
  out.push(line.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
