const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the student behind student i (0 = none); slot n + 1 is spare and serves as a dummy
// node in front of the head. Swap each pair (1st and 2nd, 3rd and 4th, ...) by relinking and
// return the new head. A last student without a partner stays where he is.
function swapPairs(nxt, n, head) {
  const dummy = n + 1;
  nxt[dummy] = head;
  let tail = dummy; // the last student of the part that is already done
  while (nxt[tail] !== 0 && nxt[nxt[tail]] !== 0) {
    const a = nxt[tail];
    const b = nxt[a];
    const after = nxt[b]; // save the rest of the queue before any arrow changes
    nxt[tail] = b;
    nxt[b] = a;
    nxt[a] = after;
    tail = a;
  }
  return nxt[dummy];
}

let pos = 0;
const t = data[pos++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = data[pos++];
  let head = data[pos++];
  const v = new Int32Array(n + 2), nxt = new Int32Array(n + 2);
  for (let i = 1; i <= n; i++) v[i] = data[pos++];
  for (let i = 1; i <= n; i++) nxt[i] = data[pos++];
  head = swapPairs(nxt, n, head);
  const line = [];
  for (let cur = head; cur !== 0; cur = nxt[cur]) line.push(v[cur]);
  out.push(line.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
