const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the batter after batter i in the order (0 = none). 1 <= k <= length of the order.
function reverseFirstK(nxt, head, k) {
  let prev = 0, cur = head;
  for (let step = 0; step < k; step++) {
    const after = nxt[cur]; // save the rest before this arrow is turned around
    nxt[cur] = prev;
    prev = cur;
    cur = after;
  }
  nxt[head] = cur; // the old first batter, now k-th, joins the rest
  return prev;
}

let pos = 0;
const t = data[pos++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = data[pos++], k = data[pos++];
  let head = data[pos++];
  const nxt = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) nxt[i] = data[pos++];
  head = reverseFirstK(nxt, head, k);
  const line = [];
  for (let cur = head; cur !== 0; cur = nxt[cur]) line.push(cur);
  out.push(line.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
