const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the student after student i (0 = none); slot n + 1 is spare and serves as a dummy
// node in front of the head. Reverse positions l..r (1-based) and return the new head.
function reverseBetween(nxt, n, head, l, r) {
  const dummy = n + 1;
  nxt[dummy] = head;
  let before = dummy;
  for (let step = 0; step < l - 1; step++) before = nxt[before];
  const first = nxt[before];
  let prev = 0, cur = first;
  for (let step = 0; step < r - l + 1; step++) {
    const after = nxt[cur]; // save the rest before this arrow is turned
    nxt[cur] = prev;
    prev = cur;
    cur = after;
  }
  nxt[before] = prev;
  nxt[first] = cur;
  return nxt[dummy];
}

let pos = 0;
const t = data[pos++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = data[pos++];
  let head = data[pos++];
  const l = data[pos++], r = data[pos++];
  const v = new Int32Array(n + 2), nxt = new Int32Array(n + 2);
  for (let i = 1; i <= n; i++) v[i] = data[pos++];
  for (let i = 1; i <= n; i++) nxt[i] = data[pos++];
  head = reverseBetween(nxt, n, head, l, r);
  const line = [];
  for (let cur = head; cur !== 0; cur = nxt[cur]) line.push(v[cur]);
  out.push(line.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
