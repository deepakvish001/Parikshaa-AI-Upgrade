const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Follows `steps` links from `start` and returns where it stops.
function walkFrom(nxt, start, steps) {
  for (let i = 0; i < steps; i++) start = nxt[start];
  return start;
}

// nxt[i] is the coach after coach i (0 = none); slot 0 is the dummy, nxt[0] is the front coach.
// Cut places l..r, turn the piece around, couple it after the p-th coach of the rake that is left.
function shunt(nxt, l, r, p) {
  const a = walkFrom(nxt, 0, l - 1); // the coach just before the piece (the dummy when l = 1)
  const first = nxt[a];
  let prev = 0, cur = first;
  // BUG: the piece l..r has r - l + 1 coaches, but the loop turns only r - l of them, so coach r is left
  // behind in the rake (and with l = r nothing is cut at all).
  for (let i = 0; i < r - l; i++) {
    const after = nxt[cur];
    nxt[cur] = prev;
    prev = cur;
    cur = after;
  }
  nxt[a] = cur; // close the gap: the rake that is left is a proper chain again
  const b = walkFrom(nxt, 0, p);
  nxt[first] = nxt[b];
  nxt[b] = prev;
}

let pos = 0;
const t = data[pos++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = data[pos++], q = data[pos++], head = data[pos++];
  const nxt = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) nxt[i] = data[pos++];
  nxt[0] = head;
  for (let j = 0; j < q; j++) {
    const l = data[pos++], r = data[pos++], p = data[pos++];
    shunt(nxt, l, r, p);
  }
  const line = [];
  for (let i = 0, cur = nxt[0]; i < n; i++, cur = nxt[cur]) line.push(cur); // print n coaches
  out.push(line.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
