const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Wrong: get returns the value but does not count as a use, so the tray keeps its old place
// in its list. A tray that is asked for again and again can still be evicted first.
const tkey = [0, 0, 0, 0];
const tval = [0, 0, 0, 0];
const prv = [-1, 0, -1, 2];
const nxt = [1, -1, 3, -1];
const where = new Map();
let size = 0;
const cap = Number(data[0]);
const q = Number(data[1]);

function unlinkNode(node) {
  nxt[prv[node]] = nxt[node];
  prv[nxt[node]] = prv[node];
}
function addFront(node, cls) {
  const head = cls === 1 ? 0 : 2;
  const first = nxt[head];
  prv[node] = head;
  nxt[node] = first;
  prv[first] = node;
  nxt[head] = node;
}

let pos = 2;
const out = [];
for (let i = 0; i < q; i++) {
  if (data[pos] === "get") {
    const key = Number(data[pos + 1]);
    pos += 2;
    out.push(where.has(key) ? tval[where.get(key)] : -1);
  } else {
    const key = Number(data[pos + 1]);
    const value = Number(data[pos + 2]);
    const cls = Number(data[pos + 3]);
    pos += 4;
    if (where.has(key)) {
      const node = where.get(key);
      unlinkNode(node);
      tval[node] = value;
      addFront(node, cls);
      continue;
    }
    if (size === cap) {
      const tail = nxt[0] !== 1 ? 1 : 3;
      const victim = prv[tail];
      unlinkNode(victim);
      where.delete(tkey[victim]);
      size--;
    }
    const node = tkey.length;
    tkey.push(key);
    tval.push(value);
    prv.push(-1);
    nxt.push(-1);
    addFront(node, cls);
    where.set(key, node);
    size++;
  }
}
process.stdout.write(out.length ? out.join("\n") + "\n" : "");
