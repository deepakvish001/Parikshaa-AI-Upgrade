const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Two doubly linked lists in one array pool, most recently used first.
// Class 1 (regular): sentinels 0 (head) and 1 (tail). Class 2 (festival): sentinels 2 and 3.
const tkey = [0, 0, 0, 0];
const tval = [0, 0, 0, 0];
const tcls = [0, 0, 0, 0];
const prv = [-1, 0, -1, 2];
const nxt = [1, -1, 3, -1];
const where = new Int32Array(100001).fill(-1);
let size = 0;
let cap = 0;
const headOf = (cls) => (cls === 1 ? 0 : 2);
const tailOf = (cls) => (cls === 1 ? 1 : 3);

function unlinkNode(node) {
  nxt[prv[node]] = nxt[node];
  prv[nxt[node]] = prv[node];
}

function addFront(node, cls) {
  const head = headOf(cls);
  const first = nxt[head];
  prv[node] = head;
  nxt[node] = first;
  prv[first] = node;
  nxt[head] = node;
  tcls[node] = cls;
}

function getTray(key) {
  const node = where[key];
  if (node === -1) return -1;
  unlinkNode(node);
  addFront(node, tcls[node]);
  return tval[node];
}

function putTray(key, value, cls) {
  let node = where[key];
  if (node !== -1) {
    unlinkNode(node);
    tval[node] = value;
    addFront(node, cls);
    return;
  }
  if (size === cap) {
    // Evict the least recently used tray of class 1; only if there is none, of class 2.
    const victimCls = nxt[headOf(1)] !== tailOf(1) ? 1 : 2;
    const victim = prv[tailOf(victimCls)];
    unlinkNode(victim);
    where[tkey[victim]] = -1;
    size--;
  }
  node = tkey.length;
  tkey.push(key);
  tval.push(value);
  tcls.push(cls);
  prv.push(-1);
  nxt.push(-1);
  addFront(node, cls);
  where[key] = node;
  size++;
}

cap = Number(data[0]);
const q = Number(data[1]);
let pos = 2;
const out = [];
for (let i = 0; i < q; i++) {
  if (data[pos] === "get") {
    out.push(getTray(Number(data[pos + 1])));
    pos += 2;
  } else {
    putTray(Number(data[pos + 1]), Number(data[pos + 2]), Number(data[pos + 3]));
    pos += 4;
  }
}
process.stdout.write(out.length ? out.join("\n") + "\n" : "");
