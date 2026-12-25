const lines = require("fs").readFileSync(0, "utf8").split("\n").map((s) => s.replace(/\r$/, ""));

class CodeScanner {
  constructor(text) {
    this.text = text;
    this.pattern = /(?<![A-Za-z0-9])[A-Z]{2}\d{3}(?![A-Za-z0-9])/g;
  }
  next() {
    const before = this.pattern.lastIndex;
    const m = this.pattern.exec(this.text);
    if (m === null) this.pattern.lastIndex = Math.max(before, this.text.length);
    return m === null ? null : [m[0], m.index];
  }
  seek(p) {
    this.pattern.lastIndex = p;
  }
}

const shelves = { A: new CodeScanner(lines[0] || ""), B: new CodeScanner(lines[1] || "") };
const q = Number(lines[2]);
const out = [];
for (let i = 0; i < q; i++) {
  const [name, op, p] = lines[3 + i].split(" ");
  if (op === "seek") shelves[name].seek(Number(p));
  else {
    const found = shelves[name].next();
    out.push(found === null ? "none" : `${found[0]} ${found[1]}`);
  }
}
console.log(out.length ? out.join("\n") : "-");
