const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class Tank {
  #cap;
  #level = 0;
  #changes = 0;
  constructor(cap) {
    this.#cap = cap;
  }
  get level() {
    return this.#level;
  }
  set level(v) {
    const next = Math.min(this.#cap, Math.max(0, v));
    if (next !== this.#level) this.#changes++;
    this.#level = next;
  }
  get free() {
    return this.#cap - this.#level;
  }
  set free(v) {
    this.level = this.#cap - v;
  }
  get percent() {
    return Math.floor((this.#level * 100) / this.#cap);
  }
  get changes() {
    return this.#changes;
  }
}

let p = 0;
const next = () => data[p++];
const cap = Number(next());
const q = Number(next());
const tank = new Tank(cap);
const out = [];
for (let t = 0; t < q; t++) {
  const cmd = next();
  const v = Number(next());
  if (cmd === "set") tank.level = v;
  else if (cmd === "pour") tank.level += v;
  else if (cmd === "free") tank.free = v;
  else tank.percent = v;
  out.push([tank.level, tank.free, tank.percent, tank.changes].join(" "));
}
console.log(out.join("\n"));
