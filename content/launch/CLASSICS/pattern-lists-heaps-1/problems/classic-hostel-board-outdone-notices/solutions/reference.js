const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function reverseLinks(head, nxt) {
  let prev = 0;
  while (head !== 0) {
    const after = nxt[head];
    nxt[head] = prev;
    prev = head;
    head = after;
  }
  return prev;
}

// nxt[i] is the node after node i, 0 means none. Return the first node that stays.
function dropOutdone(head, nxt, val) {
  head = reverseLinks(head, nxt);
  let keep = head;
  let best = val[head];
  for (let cur = nxt[head]; cur !== 0; cur = nxt[cur]) {
    if (val[cur] >= best) {
      best = val[cur];
      keep = cur;
    } else {
      nxt[keep] = nxt[cur];
    }
  }
  return reverseLinks(head, nxt);
}

const n = data[0];
const val = [0, ...data.slice(1, n + 1)];
const nxt = new Int32Array(n + 1);
for (let i = 1; i < n; i++) nxt[i] = i + 1;
let at = dropOutdone(1, nxt, val);
const out = [];
while (at !== 0 && out.length < n) {
  out.push(val[at]);
  at = nxt[at];
}
console.log(out.join(" "));
