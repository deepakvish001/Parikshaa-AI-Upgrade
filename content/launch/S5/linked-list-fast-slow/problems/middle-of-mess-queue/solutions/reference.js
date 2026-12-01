const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the student behind student i (0 = none); students are 1..n.
// slow moves one student per round, fast moves two.
function middleNode(nxt, head) {
  let slow = head, fast = head;
  // Both checks are needed before the jump of two: fast must exist, and so must the one behind it.
  while (fast !== 0 && nxt[fast] !== 0) {
    slow = nxt[slow];
    fast = nxt[nxt[fast]];
  }
  return slow;
}

let p = 0;
const t = data[p++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = data[p++];
  const head = data[p++];
  const val = new Int32Array(n + 1), nxt = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) val[i] = data[p++];
  for (let i = 1; i <= n; i++) nxt[i] = data[p++];
  out.push(val[middleNode(nxt, head)]);
}
process.stdout.write(out.join("\n") + "\n");
