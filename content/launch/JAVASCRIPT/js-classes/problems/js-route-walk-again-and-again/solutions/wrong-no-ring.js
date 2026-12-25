class Route {
  #stops = [];
  #start = 0;
  add(name) {
    this.#stops.push(name);
  }
  move(k) {
    const n = this.#stops.length;
    if (n > 0) this.#start = (this.#start + k) % n;
  }
  drop() {
    this.#stops.splice(this.#start, 1);
    if (this.#start >= this.#stops.length) this.#start = 0;
  }
  *[Symbol.iterator]() {
    yield* this.#stops.slice(this.#start);
  }
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const q = Number(lines[0]);
const route = new Route();
const out = [];
for (let i = 1; i <= q; i++) {
  const [op, x] = lines[i].split(" ");
  if (op === "add") route.add(x);
  else if (op === "move") route.move(Number(x));
  else if (op === "drop") route.drop();
  else if (op === "list") out.push([...route].join(" ") || "-");
  else if (op === "head") {
    const [a = "-", b = "-"] = route;
    out.push(`${a} ${b}`);
  } else if (op === "pairs") {
    let count = 0;
    for (const a of route) for (const b of route) if (a.length < b.length) count++;
    out.push(String(count));
  } else {
    const first = route[Symbol.iterator]();
    const second = route[Symbol.iterator]();
    for (let k = Number(x); k > 0; k--) second.next();
    const row = [];
    while (true) {
      const b = second.next();
      if (b.done) break;
      const a = first.next();
      if (a.done) break;
      row.push(`${a.value}>${b.value}`);
    }
    out.push(row.join(" ") || "-");
  }
}
console.log(out.join("\n"));
