const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class CheckPool {
  constructor() {
    this.row = [];
    this.place = new Map();
  }
  join(id) {
    if (this.place.has(id)) return 0;
    this.place.set(id, this.row.length);
    this.row.push(id);
    return 1;
  }
  leave(id) {
    const p = this.place.get(id);
    if (p === undefined) return 0;
    const last = this.row[this.row.length - 1];
    this.row[p] = last;
    this.place.set(last, p);
    this.row.pop();
    this.place.delete(id);
    return 1;
  }
  pick(r) {
    return this.row.length ? this.row[r % this.row.length] : -1;
  }
}

let at = 0;
let q = Number(data[at++]);
const pool = new CheckPool();
const out = [];
while (q--) {
  const kind = data[at++];
  const x = Number(data[at++]);
  out.push(kind === "J" ? pool.join(x) : kind === "L" ? pool.leave(x) : pool.pick(x));
}
console.log(out.join("\n"));
