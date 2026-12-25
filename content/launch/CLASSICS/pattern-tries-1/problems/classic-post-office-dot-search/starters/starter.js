const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class NameBook {
  constructor() {
  }

  add(word) {
    // TODO: your code here
  }

  has(pattern) {
    // TODO: your code here
    return false;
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
