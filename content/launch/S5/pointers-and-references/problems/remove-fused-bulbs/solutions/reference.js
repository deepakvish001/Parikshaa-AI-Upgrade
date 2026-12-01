const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// col[i] is the colour of bulb i, nxt[i] the bulb after it (0 = none).
// Index nxt.length - 1 is a spare slot: a dummy bulb in front of the first one.
function removeAll(col, nxt, head, v) {
  const dummy = nxt.length - 1;
  nxt[dummy] = head;
  let prev = dummy;
  while (nxt[prev] !== 0) {
    const cur = nxt[prev];
    if (col[cur] === v) nxt[prev] = nxt[cur];
    else prev = cur;
  }
  return nxt[dummy];
}

let pos = 0;
const t = data[pos++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = data[pos++];
  let head = data[pos++];
  const v = data[pos++];
  const col = new Int32Array(n + 2), nxt = new Int32Array(n + 2);
  for (let i = 1; i <= n; i++) col[i] = data[pos++];
  for (let i = 1; i <= n; i++) nxt[i] = data[pos++];
  head = removeAll(col, nxt, head, v);
  if (head === 0) {
    out.push("EMPTY");
    continue;
  }
  const line = [];
  for (let cur = head; cur !== 0; cur = nxt[cur]) line.push(cur);
  out.push(line.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
