const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the student behind student i (0 = none); students are 1..n.
// Two spare slots are dummy fronts: n + 1 for the odd line, n + 2 for the even line.
function regroup(nxt, head) {
  const n = nxt.length - 3;
  const oddDummy = n + 1, evenDummy = n + 2;
  let oddTail = oddDummy, evenTail = evenDummy;
  let cur = head, pos = 1;
  while (cur !== 0) {
    if (pos % 2 === 1) {
      nxt[oddTail] = cur;
      oddTail = cur;
    } else {
      nxt[evenTail] = cur;
      evenTail = cur;
    }
    cur = nxt[cur];
    pos++;
  }
  // Cut the even line, or its last student would still point into the old line.
  nxt[evenTail] = 0;
  nxt[oddTail] = nxt[evenDummy];
  return nxt[oddDummy];
}

let p = 0;
const t = data[p++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = data[p++];
  let head = data[p++];
  const val = new Int32Array(n + 3), nxt = new Int32Array(n + 3);
  for (let i = 1; i <= n; i++) val[i] = data[p++];
  for (let i = 1; i <= n; i++) nxt[i] = data[p++];
  head = regroup(nxt, head);
  const line = [];
  for (let cur = head; cur !== 0; cur = nxt[cur]) line.push(val[cur]);
  out.push(line.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
