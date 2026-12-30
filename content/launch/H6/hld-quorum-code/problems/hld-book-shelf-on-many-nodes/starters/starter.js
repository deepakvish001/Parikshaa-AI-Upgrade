class Shelves {
  constructor(nodes, w, r) {
    // TODO: keep what you need
  }

  write(book, version, shelf) {
    return false;
  }

  read(book, start) {
    return null;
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
