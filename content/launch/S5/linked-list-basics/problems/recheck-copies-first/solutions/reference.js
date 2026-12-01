const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// marks[i] is the mark on copy i, nxt[i] the copy after it (0 = none); copies are 1..n.
// Two spare slots are dummy fronts: n + 1 for the "below x" pile, n + 2 for the rest.
function partitionCopies(marks, nxt, head, x) {
  const n = nxt.length - 3;
  const lowDummy = n + 1, highDummy = n + 2;
  let lowTail = lowDummy, highTail = highDummy;
  let cur = head;
  while (cur !== 0) {
    if (marks[cur] < x) {
      nxt[lowTail] = cur;
      lowTail = cur;
    } else {
      nxt[highTail] = cur;
      highTail = cur;
    }
    cur = nxt[cur];
  }
  // Cut the second pile, or its last copy would still point into the old order.
  nxt[highTail] = 0;
  nxt[lowTail] = nxt[highDummy];
  return nxt[lowDummy];
}

let p = 0;
const t = data[p++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = data[p++];
  let head = data[p++];
  const x = data[p++];
  const marks = new Int32Array(n + 3), nxt = new Int32Array(n + 3);
  for (let i = 1; i <= n; i++) marks[i] = data[p++];
  for (let i = 1; i <= n; i++) nxt[i] = data[p++];
  head = partitionCopies(marks, nxt, head, x);
  const line = [];
  for (let cur = head; cur !== 0; cur = nxt[cur]) line.push(cur);
  out.push(line.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
