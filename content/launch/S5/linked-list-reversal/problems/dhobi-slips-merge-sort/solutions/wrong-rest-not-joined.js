const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Merges two sorted chains a and b (0 = empty); slot 0 is the dummy. Ties: the slip from a goes first.
function mergeChains(val, nxt, a, b) {
  let tail = 0;
  while (a !== 0 && b !== 0) {
    if (val[b] < val[a]) { nxt[tail] = b; tail = b; b = nxt[b]; }
    else { nxt[tail] = a; tail = a; a = nxt[a]; }
  }
  // BUG: when one side runs out, the rest of the other side is never hung after tail, so it is lost.
  nxt[tail] = 0;
  return nxt[0];
}

// Sorts the chain from head by val, stable, by relinking (recursion depth about log2 n).
function sortList(val, nxt, head) {
  if (head === 0 || nxt[head] === 0) return head;
  let slow = head, fast = nxt[head];
  while (fast !== 0 && nxt[fast] !== 0) {
    slow = nxt[slow];
    fast = nxt[nxt[fast]];
  }
  let right = nxt[slow];
  nxt[slow] = 0;
  const left = sortList(val, nxt, head);
  right = sortList(val, nxt, right);
  return mergeChains(val, nxt, left, right);
}

let pos = 0;
const t = data[pos++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = data[pos++];
  const val = new Int32Array(n + 1), nxt = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) {
    val[i] = data[pos++];
    nxt[i] = i < n ? i + 1 : 0;
  }
  const head = sortList(val, nxt, 1);
  const line = [];
  for (let cur = head; cur !== 0; cur = nxt[cur]) line.push(cur);
  out.push(line.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
