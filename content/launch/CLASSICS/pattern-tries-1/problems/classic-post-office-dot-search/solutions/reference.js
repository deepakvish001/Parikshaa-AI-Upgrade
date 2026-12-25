const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class NameBook {
  constructor() {
    this.root = new Map();
  }

  add(word) {
    let node = this.root;
    for (const ch of word) {
      if (!node.has(ch)) node.set(ch, new Map());
      node = node.get(ch);
    }
    node.set("$", true);
  }

  has(pattern) {
    const walk = (node, i) => {
      if (i === pattern.length) return node.has("$");
      if (pattern[i] !== ".") return node.has(pattern[i]) && walk(node.get(pattern[i]), i + 1);
      for (const [key, child] of node) if (key !== "$" && walk(child, i + 1)) return true;
      return false;
    };
    return walk(this.root, 0);
  }
}

const book = new NameBook();
const out = [];
for (let i = 0; i < Number(data[0]); i++) {
  const op = data[1 + 2 * i];
  const text = data[2 + 2 * i];
  if (op === "add") book.add(text);
  else out.push(book.has(text) ? "yes" : "no");
}
console.log(out.join("\n"));
