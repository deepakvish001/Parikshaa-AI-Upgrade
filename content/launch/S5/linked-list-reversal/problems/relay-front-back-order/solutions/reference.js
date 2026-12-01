const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Turns every arrow of the chain from head around and returns the new head (0 = empty chain).
function reverseChain(nxt, head) {
  let prev = 0, cur = head;
  while (cur !== 0) {
    const after = nxt[cur];
    nxt[cur] = prev;
    prev = cur;
    cur = after;
  }
  return prev;
}

// nxt[i] is the runner after runner i (0 = none). Relinks the list into L1, Ln, L2, Ln-1, ...
function reorderLine(nxt, head) {
  let slow = head, fast = head;
  while (nxt[fast] !== 0 && nxt[nxt[fast]] !== 0) { // slow: last runner of the first half
    slow = nxt[slow];
    fast = nxt[nxt[fast]];
  }
  let second = nxt[slow];
  nxt[slow] = 0;
  second = reverseChain(nxt, second);
  let first = head;
  while (second !== 0) { // weave one from each half
    const aNext = nxt[first], bNext = nxt[second];
    nxt[first] = second;
    nxt[second] = aNext;
    first = aNext;
    second = bNext;
  }
}

let pos = 0;
const t = data[pos++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = data[pos++], head = data[pos++];
  const nxt = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) nxt[i] = data[pos++];
  reorderLine(nxt, head);
  const line = [];
  for (let cur = head; cur !== 0; cur = nxt[cur]) line.push(cur);
  out.push(line.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
