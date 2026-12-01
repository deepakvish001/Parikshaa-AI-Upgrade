const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the coach behind coach i (0 = none); coaches are 1..n.
// Slot n + 1 is a dummy coach in front of the first one, so removing the first coach needs no special case.
function deleteMiddle(nxt, head) {
  const dummy = nxt.length - 1;
  nxt[dummy] = head;
  let slow = dummy, fast = head;
  // slow starts one place behind fast's start, so it stops just BEFORE the first middle.
  while (nxt[fast] !== 0 && nxt[nxt[fast]] !== 0) {
    slow = nxt[slow];
    fast = nxt[nxt[fast]];
  }
  const mid = nxt[slow];
  nxt[slow] = nxt[mid];
  return nxt[dummy];
}

let p = 0;
const t = data[p++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = data[p++];
  let head = data[p++];
  const val = new Int32Array(n + 2), nxt = new Int32Array(n + 2);
  for (let i = 1; i <= n; i++) val[i] = data[p++];
  for (let i = 1; i <= n; i++) nxt[i] = data[p++];
  head = deleteMiddle(nxt, head);
  const line = [];
  for (let cur = head; cur !== 0; cur = nxt[cur]) line.push(val[cur]);
  out.push(line.length > 0 ? line.join(" ") : "empty");
}
process.stdout.write(out.join("\n") + "\n");
