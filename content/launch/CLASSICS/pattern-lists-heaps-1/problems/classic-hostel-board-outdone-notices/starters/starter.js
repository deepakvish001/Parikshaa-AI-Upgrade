const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// nxt[i] is the node after node i, 0 means none. Return the first node that stays.
function dropOutdone(head, nxt, val) {
  // TODO: your code here
  return head;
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
