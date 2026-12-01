const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// tm[i] is the time of runner node i, nxt[i] the next node (0 = null).
// The last slot of nxt is a spare node: a dummy in front of the head.
function insertSorted(tm, nxt, head, node) {
  const dummy = nxt.length - 1;
  nxt[dummy] = head;
  let prev = dummy;
  // Move past every runner whose time is <= the new time: ties stay ahead of the newcomer.
  while (nxt[prev] !== 0 && tm[nxt[prev]] <= tm[node]) prev = nxt[prev];
  nxt[node] = nxt[prev]; // the new node points to the first slower runner (or null)
  nxt[prev] = node;
  return nxt[dummy];
}

let pos = 0;
const t = data[pos++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = data[pos++];
  const q = data[pos++];
  const m = n + q;
  const bib = new Int32Array(m + 2), tm = new Int32Array(m + 2), nxt = new Int32Array(m + 2);
  for (let i = 1; i <= n; i++) {
    bib[i] = data[pos++];
    tm[i] = data[pos++];
    nxt[i] = i < n ? i + 1 : 0;
  }
  let head = n > 0 ? 1 : 0;
  for (let i = n + 1; i <= m; i++) {
    bib[i] = data[pos++];
    tm[i] = data[pos++];
    head = insertSorted(tm, nxt, head, i);
  }
  const line = [];
  for (let cur = head; cur !== 0; cur = nxt[cur]) line.push(bib[cur]);
  out.push(line.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
