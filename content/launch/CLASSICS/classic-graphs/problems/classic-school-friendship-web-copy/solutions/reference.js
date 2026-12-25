class Node {
  constructor(val) {
    this.val = val;
    this.neighbors = [];
  }
}

// Return the copy of this node; every node reachable from it must be copied.
function cloneGraph(node) {
  const copies = new Map([[node.val, new Node(node.val)]]);
  const order = [node];
  for (let at = 0; at < order.length; at++) {
    const old = order[at];
    for (const friend of old.neighbors) {
      if (!copies.has(friend.val)) {
        copies.set(friend.val, new Node(friend.val));
        order.push(friend);
      }
      copies.get(old.val).neighbors.push(copies.get(friend.val));
    }
  }
  return copies.get(node.val);
}

function main() {
  const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
  const n = data[0], m = data[1];
  const nodes = [];
  for (let i = 0; i <= n; i++) nodes.push(new Node(i));
  for (let k = 0; k < m; k++) {
    const a = data[2 + 2 * k], b = data[3 + 2 * k];
    nodes[a].neighbors.push(nodes[b]);
    nodes[b].neighbors.push(nodes[a]);
  }
  const copy = cloneGraph(nodes[1]);
  const originals = new Set(nodes);
  const found = new Map();
  const order = [];
  let good = Boolean(copy) && !originals.has(copy) && copy.val === 1;
  if (good) {
    found.set(1, copy);
    order.push(copy);
  }
  for (let at = 0; good && at < order.length; at++) {
    for (const y of order[at].neighbors) {
      if (!y || originals.has(y) || !(y.val >= 1 && y.val <= n) || (found.has(y.val) && found.get(y.val) !== y)) {
        good = false;
        break;
      }
      if (!found.has(y.val)) {
        found.set(y.val, y);
        order.push(y);
      }
    }
  }
  if (!good || found.size !== n) {
    console.log("not a deep copy");
    return;
  }
  const out = [];
  for (let i = 1; i <= n; i++) {
    const values = found.get(i).neighbors.map((y) => y.val).sort((a, b) => a - b);
    out.push([values.length, ...values].join(" "));
  }
  console.log(out.join("\n"));
}

main();
