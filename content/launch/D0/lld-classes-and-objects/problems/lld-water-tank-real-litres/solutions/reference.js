class WaterTank {
  #capacity;
  #level = 0;
  constructor(capacity) {
    this.#capacity = capacity;
  }
  fill(litres) {
    const moved = Math.min(litres, this.space());
    this.#level += moved;
    return moved;
  }
  drain(litres) {
    const moved = Math.min(litres, this.#level);
    this.#level -= moved;
    return moved;
  }
  level() {
    return this.#level;
  }
  space() {
    return this.#capacity - this.#level;
  }
}

// ---- The program around your classes. ----
function pour(source, target, litres) {
  const taken = source.drain(litres);
  const moved = target.fill(taken);
  source.fill(taken - moved);
  return moved;
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const tanks = new Map();
for (const row of rows.slice(1)) {
  const [command, name, ...rest] = row.trim().split(" ");
  const tank = tanks.get(name);
  if (command === "tank") tanks.set(name, new WaterTank(Number(rest[0])));
  else if (command === "fill") out.push(tank.fill(Number(rest[0])));
  else if (command === "drain") out.push(tank.drain(Number(rest[0])));
  else if (command === "pour") out.push(pour(tank, tanks.get(rest[0]), Number(rest[1])));
  else out.push(command === "level" ? tank.level() : tank.space());
}
console.log(out.join("\n"));
