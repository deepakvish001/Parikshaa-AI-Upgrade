const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const keys = data[1];
const k = keys.length;
// Linked list in typed arrays; node 0 is the sentinel that closes the ring.
const nxt = new Int32Array(k + 1);
const prv = new Int32Array(k + 1);
const ch = new Array(k + 1);
let cur = 0;
let used = 0;
const linkAfter = (a, x) => {
  const b = nxt[a];
  prv[x] = a;
  nxt[x] = b;
  nxt[a] = x;
  prv[b] = x;
};
const unlink = (x) => {
  const a = prv[x];
  const b = nxt[x];
  nxt[a] = b;
  prv[b] = a;
};
for (let i = 0; i < k; i++) {
  const key = keys[i];
  if (key >= "a") {
    ch[++used] = key;
    linkAfter(cur, used);
    cur = used;
  } else if (key === "L") {
    if (cur !== 0) cur = prv[cur];
  } else if (key === "R") {
    if (nxt[cur] !== 0) cur = nxt[cur];
  } else if (key === "B") {
    if (cur !== 0) {
      unlink(cur);
      cur = prv[cur];
    }
  } else if (key === "D") {
    if (nxt[cur] !== 0) unlink(nxt[cur]);
  } else if (key === "H") {
    cur = 0;
  } else {
    cur = prv[0];
  }
}
const parts = [];
for (let x = nxt[0]; x !== 0; x = nxt[x]) parts.push(ch[x]);
process.stdout.write((parts.length ? parts.join("") : "EMPTY") + "\n");
