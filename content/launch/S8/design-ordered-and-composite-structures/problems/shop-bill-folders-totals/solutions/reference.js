const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class BillFolders {
  constructor() {
    this.root = { folder: true, sum: 0, kids: new Map() };
  }
  split(path) {
    return path.split("/").filter(Boolean);
  }
  chain(names) {
    const nodes = [this.root];
    for (const name of names) {
      const child = nodes[nodes.length - 1].kids.get(name);
      if (!child) return null;
      nodes.push(child);
    }
    return nodes;
  }
  save(path, amount) {
    const names = this.split(path);
    let node = this.root;
    for (let i = 0; i < names.length; i++) {
      node = node.kids.get(names[i]);
      if (!node) break;
      if (node.folder === (i === names.length - 1)) return 0;
    }
    node = this.root;
    const nodes = [node];
    for (let i = 0; i < names.length; i++) {
      let child = node.kids.get(names[i]);
      if (!child) {
        child = { folder: i < names.length - 1, sum: 0, kids: new Map() };
        node.kids.set(names[i], child);
      }
      node = child;
      nodes.push(node);
    }
    const change = amount - node.sum;
    for (const each of nodes) each.sum += change;
    return 1;
  }
  total(path) {
    const nodes = this.chain(this.split(path));
    return nodes ? nodes[nodes.length - 1].sum : 0;
  }
  move(src, dst) {
    const a = this.split(src);
    const b = this.split(dst);
    const from = this.chain(a);
    const to = this.chain(b.slice(0, -1));
    const inside = b.length >= a.length && a.every((name, i) => name === b[i]);
    if (!from || !to || inside) return 0;
    const parent = to[to.length - 1];
    const last = b[b.length - 1];
    if (!parent.folder || parent.kids.has(last)) return 0;
    const node = from.pop();
    from[from.length - 1].kids.delete(a[a.length - 1]);
    for (const each of from) each.sum -= node.sum;
    parent.kids.set(last, node);
    for (const each of to) each.sum += node.sum;
    return 1;
  }
}

const folders = new BillFolders();
const out = [];
let i = 0;
let q = Number(data[i++]);
while (q--) {
  const op = data[i++];
  const path = data[i++];
  if (op === "S") out.push(folders.save(path, Number(data[i++])));
  else if (op === "T") out.push(folders.total(path));
  else out.push(folders.move(path, data[i++]));
}
console.log(out.join("\n"));
