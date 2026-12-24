const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class FineBook {
  constructor() {
    // TODO: your code here
  }


  put(code, fine) {
    return -1;
  }

  get(code) {
    return -1;
  }

  remove(code) {
    return -1;
  }
}

const book = new FineBook();
const out = [];
let at = 1;
for (let i = 0; i < Number(data[0]); i++) {
  const op = data[at++];
  const code = Number(data[at++]);
  if (op === "put") out.push(book.put(code, Number(data[at++])));
  else if (op === "get") out.push(book.get(code));
  else out.push(book.remove(code));
}
console.log(out.join("\n"));
