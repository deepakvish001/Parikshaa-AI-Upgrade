class Shelves {
  constructor(nodes, w, r) {
    Object.assign(this, { nodes, w, r });
  }

  write(book, version, shelf) {
    let stored = 0;
    for (const node of this.nodes) {
      if (node.put(book, version, shelf)) stored += 1;
    }
    return stored >= this.w;
  }

  read(book, start) {
    let newest = null;
    let answers = 0;
    for (let i = 0; i < this.nodes.length && answers < this.r; i++) {
      const copy = this.nodes[(start + i) % this.nodes.length].get(book);
      if (copy === null) continue;
      answers += 1;
      if (newest === null || copy[0] > newest[0]) newest = copy;
    }
    return answers === this.r ? newest : null;
  }
}

// ---- The program around your class. ----
class Node {
  static calls = 0;
  up = true;
  copies = new Map();

  put(book, version, shelf) {
    Node.calls += 1;
    if (this.up) this.copies.set(book, [version, shelf]);
    return this.up;
  }

  get(book) {
    Node.calls += 1;
    return this.up ? this.copies.get(book) ?? [0, "-"] : null;
  }
}

function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [n, w, r] = lines[1].split(" ").map(Number);
  const nodes = Array.from({ length: n }, () => new Node());
  const shelves = new Shelves(nodes, w, r);
  let version = 0;
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, what, last] = line.split(" ");
    Node.calls = 0;
    if (kind === "down" || kind === "up") {
      nodes[Number(what)].up = kind === "up";
    } else if (kind === "write") {
      version += 1;
      const ok = shelves.write(what, version, last);
      out.push(`${ok ? "stored" : "failed"} v${version} calls ${Node.calls}`);
    } else {
      const copy = shelves.read(what, Number(last));
      out.push(`${copy === null ? "no quorum" : `${copy[1]} v${copy[0]}`} calls ${Node.calls}`);
    }
  }
  console.log(out.join("\n"));
}

main();
