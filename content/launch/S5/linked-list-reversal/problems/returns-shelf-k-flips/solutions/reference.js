const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the book after book i (0 = none). Slot 0 is the dummy: nxt[0] holds the first book.
function reverseInGroups(nxt, head, k) {
  nxt[0] = head;
  let groupPrev = 0;
  while (true) {
    let probe = nxt[groupPrev], count = 0;
    while (probe !== 0 && count < k) { // are there k books after groupPrev?
      probe = nxt[probe];
      count++;
    }
    if (count < k) break; // fewer than k left: the last group stays
    const first = nxt[groupPrev]; // old first of the group, its last after the turn
    let prev = probe, cur = first; // prev starts at the book after the group
    for (let step = 0; step < k; step++) {
      const after = nxt[cur];
      nxt[cur] = prev;
      prev = cur;
      cur = after;
    }
    nxt[groupPrev] = prev; // the part before now leads into the turned group
    groupPrev = first;
  }
  return nxt[0];
}

let pos = 0;
const t = data[pos++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = data[pos++], k = data[pos++];
  let head = data[pos++];
  const nxt = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) nxt[i] = data[pos++];
  head = reverseInGroups(nxt, head, k);
  const line = [];
  for (let cur = head; cur !== 0; cur = nxt[cur]) line.push(cur);
  out.push(line.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
