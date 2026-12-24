const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class PointsBook {
  constructor() {
    this.given = 0;
    this.base = new Map();
  }

  join(id, points) {
    this.base.set(id, points - this.given);
  }

  bonus(d) {
    this.given += d;
  }

  get(id) {
    const kept = this.base.get(id);
    return kept === undefined ? -1 : kept + this.given;
  }

  leave(id) {
    const kept = this.base.get(id);
    if (kept === undefined) return -1;
    this.base.delete(id);
    return kept + this.given;
  }
}

const book = new PointsBook();
const out = [];
let at = 1;
for (let i = 0; i < Number(data[0]); i++) {
  const op = data[at++];
  const x = Number(data[at++]);
  if (op === "join") book.join(x, Number(data[at++]));
  else if (op === "bonus") book.bonus(x);
  else if (op === "get") out.push(book.get(x));
  else out.push(book.leave(x));
}
console.log(out.join("\n"));
