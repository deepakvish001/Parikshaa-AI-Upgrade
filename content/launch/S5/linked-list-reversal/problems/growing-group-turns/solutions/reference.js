const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the cadet behind cadet i (0 = none); slot n + 1 is spare and serves as a dummy in front of
// the head. Groups from the front have sizes 1, 2, 3, ...; every full group is reversed; a short last
// group is reversed only if it has an even number of cadets. Returns the new head.
function turnGroups(nxt, n, head) {
  const dummy = n + 1;
  nxt[dummy] = head;
  let before = dummy, size = 1;
  while (nxt[before] !== 0) {
    let cnt = 0, p = nxt[before];
    while (p !== 0 && cnt < size) {
      cnt++;
      p = nxt[p];
    }
    if (cnt < size && cnt % 2 === 1) break;
    const first = nxt[before];
    let prev = 0, cur = first;
    for (let step = 0; step < cnt; step++) {
      const after = nxt[cur];
      nxt[cur] = prev;
      prev = cur;
      cur = after;
    }
    nxt[before] = prev;
    nxt[first] = cur;
    before = first;
    size++;
  }
  return nxt[dummy];
}

let pos = 0;
const t = data[pos++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = data[pos++];
  let head = data[pos++];
  const nxt = new Int32Array(n + 2);
  for (let i = 1; i <= n; i++) nxt[i] = data[pos++];
  head = turnGroups(nxt, n, head);
  const line = [];
  for (let cur = head; cur !== 0; cur = nxt[cur]) line.push(cur);
  out.push(line.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
