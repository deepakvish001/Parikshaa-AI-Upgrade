const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the coach coupled behind coach i; 0 means "nothing behind".
function insertAfter(nxt, head, x, c) {
  if (x === 0) {
    // Front: first hook c to the old first coach, only then move head.
    nxt[c] = head;
    head = c;
  } else {
    // After coach x: c first takes over what was behind x, then x points to c.
    nxt[c] = nxt[x];
    nxt[x] = c;
  }
  return head;
}

const n = data[0], q = data[1];
let head = data[2];
const nxt = new Int32Array(n + q + 1);
for (let i = 1; i <= n; i++) nxt[i] = data[2 + i];
for (let k = 1; k <= q; k++) {
  head = insertAfter(nxt, head, data[2 + n + k], n + k);
}
const out = [];
for (let cur = head; cur !== 0; cur = nxt[cur]) out.push(cur);
process.stdout.write(out.join(" ") + "\n");
