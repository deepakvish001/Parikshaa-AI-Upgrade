class Walk {
  rank(rack, pieces) {
    throw new Error("write rank in your class");
  }
}

class Tally {
  #counts = new Map();
  get(item) {
    return this.#counts.get(item) ?? 0;
  }
  add(item, quantity) {
    this.#counts.set(item, this.get(item) + quantity);
  }
  items() {
    return [...this.#counts.keys()].filter((item) => this.get(item) > 0);
  }
}

class Rack {
  #free;
  #goods = new Tally();
  constructor(name, room) {
    this.name = name;
    this.#free = room;
  }
  get free() {
    return this.#free;
  }
  pieces(item) {
    return this.#goods.get(item);
  }
  add(item, quantity) {
    this.#goods.add(item, quantity);
    this.#free -= quantity;
  }
  take(item, quantity) {
    this.add(item, -quantity);
  }
  rows() {
    return this.#goods.items().sort().map((item) => `${item}:${this.pieces(item)}`);
  }
}

class Order {
  promised = new Tally();
  returned = new Tally();
  picked = false;
  mayReturn(item, quantity) {
    return this.returned.get(item) + quantity <= this.promised.get(item);
  }
}

class Warehouse {
  #walk;
  #racks = new Map();
  #orders = new Map();
  #damaged = new Tally();
  constructor(walk) {
    this.#walk = walk;
  }
  addRack(rack, room) {
    if (this.#racks.has(rack)) return false;
    this.#racks.set(rack, new Rack(rack, room));
    return true;
  }
  putAway(item, quantity) {
    const all = [...this.#racks.values()];
    if (all.reduce((sum, r) => sum + r.free, 0) < quantity) return [];
    const rows = [];
    for (const r of [...all.filter((r) => r.pieces(item) > 0), ...all.filter((r) => r.pieces(item) === 0)]) {
      const part = Math.min(quantity, r.free);
      if (part === 0) continue;
      r.add(item, part);
      quantity -= part;
      rows.push(`${r.name}:${part}`);
    }
    return rows;
  }
  available(item) {
    let left = 0;
    for (const r of this.#racks.values()) left += r.pieces(item);
    for (const o of this.#orders.values()) if (!o.picked) left -= o.promised.get(item);
    return left;
  }
  #open(order) {
    const found = this.#orders.get(order);
    return found && !found.picked ? found : null;
  }
  reserve(order, item, quantity) {
    if (this.available(item) < quantity || (this.#orders.has(order) && !this.#open(order))) return false;
    if (!this.#orders.has(order)) this.#orders.set(order, new Order());
    this.#orders.get(order).promised.add(item, quantity);
    return true;
  }
  pick(order) {
    const found = this.#open(order);
    if (!found) return [];
    const rows = [];
    for (const item of found.promised.items()) {
      const way = [...this.#racks.values()]
        .filter((r) => r.pieces(item) > 0)
        .map((rack) => ({ rack, rank: this.#walk.rank(rack.name, rack.pieces(item)) }))
        .sort((a, b) => a.rank - b.rank);
      let need = found.promised.get(item);
      for (const { rack } of way) {
        const part = Math.min(need, rack.pieces(item));
        if (part === 0) break;
        rack.take(item, part);
        need -= part;
        rows.push(`${rack.name}:${item}:${part}`);
      }
    }
    found.picked = true;
    return rows;
  }
  cancel(order) {
    return this.#open(order) !== null && this.#orders.delete(order);
  }
  takeBack(order, item, quantity, good) {
    const found = this.#orders.get(order);
    if (!found || !found.picked) return "unknown";
    if (!found.mayReturn(item, quantity)) return "many";
    if (good && this.putAway(item, quantity).length === 0) return "full";
    if (!good) this.#damaged.add(item, quantity);
    found.returned.add(item, quantity);
    return "ok";
  }
  damaged(item) {
    return this.#damaged.get(item);
  }
  show(rack) {
    return this.#racks.has(rack) ? this.#racks.get(rack).rows() : [];
  }
}

// ---- The program around your classes. ----
class Nearest extends Walk {
  constructor(steps) {
    super();
    this.steps = steps;
  }
  rank(rack, pieces) {
    return this.steps.get(rack);
  }
}

class Fullest extends Walk {
  rank(rack, pieces) {
    return -pieces;
  }
}

class Emptiest extends Walk {
  rank(rack, pieces) {
    return pieces;
  }
}

const walks = { nearest: Nearest, fullest: Fullest, emptiest: Emptiest };
const lines = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let house = null;
let steps = null;
for (const row of lines.slice(1)) {
  const [name, a, b, c, d] = row.trim().split(" ");
  let r;
  if (name === "house") {
    steps = new Map();
    house = new Warehouse(new walks[a](steps));
    continue;
  }
  if (name === "rack") {
    r = house.addRack(a, Number(b));
    if (r) steps.set(a, Number(c));
  } else if (name === "put") r = house.putAway(a, Number(b));
  else if (name === "available") r = house.available(a);
  else if (name === "damaged") r = house.damaged(a);
  else if (name === "show") r = house.show(a);
  else if (name === "reserve") r = house.reserve(a, b, Number(c));
  else if (name === "pick") r = house.pick(a);
  else if (name === "cancel") r = house.cancel(a);
  else r = house.takeBack(a, b, Number(c), d === "good");
  if (Array.isArray(r)) {
    out.push(r.join(" ") || "-");
    r.length = 0;
  } else out.push(typeof r === "boolean" ? (r ? "yes" : "no") : r);
}
console.log(out.join("\n"));
