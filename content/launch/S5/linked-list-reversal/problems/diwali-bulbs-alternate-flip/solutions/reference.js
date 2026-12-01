const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the bulb after bulb i (0 = none). Flip group 1, keep group 2, flip group 3, ... (groups of k from
// the front; a short last group follows the same turn). Slot 0 is the dummy before bulb 1.
function flipAlternate(nxt, head, k) {
  nxt[0] = head;
  let groupPrev = 0, flip = true;
  while (nxt[groupPrev] !== 0) {
    if (flip) {
      const first = nxt[groupPrev];
      let prev = 0, cur = first, count = 0;
      while (cur !== 0 && count < k) {
        const after = nxt[cur];
        nxt[cur] = prev;
        prev = cur;
        cur = after;
        count++;
      }
      nxt[groupPrev] = prev;
      nxt[first] = cur;
      groupPrev = first;
    } else {
      for (let count = 0; nxt[groupPrev] !== 0 && count < k; count++) groupPrev = nxt[groupPrev];
    }
    flip = !flip;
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
  head = flipAlternate(nxt, head, k);
  const line = [];
  for (let cur = head; cur !== 0; cur = nxt[cur]) line.push(cur);
  out.push(line.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
