const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the player after player i (0 = none); players are 1..n.
// Cuts the order after the first half (which gets the extra player when n is odd)
// and returns the first player of the second half (0 if it is empty).
function splitHalves(nxt, head) {
  let slow = head, fast = head;
  // First-middle loop: slow stops on the LAST player of the first half.
  while (nxt[fast] !== 0 && nxt[nxt[fast]] !== 0) {
    slow = nxt[slow];
    fast = nxt[nxt[fast]];
  }
  const second = nxt[slow];
  nxt[slow] = 0;
  return second;
}

function half(val, nxt, cur) {
  const line = [];
  for (; cur !== 0; cur = nxt[cur]) line.push(val[cur]);
  return line.length > 0 ? line.join(" ") : "empty";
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
  const second = splitHalves(nxt, head);
  out.push(half(val, nxt, head));
  out.push(half(val, nxt, second));
}
process.stdout.write(out.join("\n") + "\n");
