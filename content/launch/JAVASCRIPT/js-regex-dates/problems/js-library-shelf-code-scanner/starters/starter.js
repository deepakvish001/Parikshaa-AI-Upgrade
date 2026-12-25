const lines = require("fs").readFileSync(0, "utf8").split("\n").map((s) => s.replace(/\r$/, ""));

class CodeScanner {
  constructor(text) {}
  next() {
    return null;
  }
  seek(p) {}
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
