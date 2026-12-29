class Partner {
  quote(grams, km) {
    throw new Error("write quote in your class");
  }

  book(id, grams, km) {
    throw new Error("write book in your class");
  }

  cancel(id) {
    throw new Error("write cancel in your class");
  }

  due() {
    throw new Error("write due in your class");
  }
}

class CyclePartner extends Partner {
  #open = new Map();
  quote(grams, km) {
    if (grams > 5000) throw new Error("too heavy for a cycle");
    return 10 + 2 * km;
  }

  book(id, grams, km) {
    if (this.#open.has(id)) return false;
    this.#open.set(id, this.quote(grams, km));
    return true;
  }

  cancel(id) {
    return this.#open.delete(id);
  }

  due() {
    return [...this.#open.values()].reduce((sum, price) => sum + price, 0);
  }
}

class VanPartner extends Partner {
  #prices = new Map();
  #due = 0;
  quote(grams, km) {
    if (grams < 2000) throw new Error("too light for a van");
    return 60 + km + 4 * Math.ceil(grams / 1000);
  }

  book(id, grams, km) {
    const price = this.quote(grams, km);
    this.#prices.set(id, price);
    this.#due += price;
    return true;
  }

  cancel(id) {
    if (!this.#prices.has(id)) return false;
    this.#due -= this.#prices.get(id);
    return this.#prices.delete(id);
  }

  due() {
    return this.#due;
  }
}

class DronePartner extends Partner {
  #prices = new Map();
  #paise = 0;
  quote(grams, km) {
    return km <= 20 ? 2550 + grams : 0;
  }

  book(id, grams, km) {
    if (this.#prices.has(id) || km > 20) return false;
    this.#prices.set(id, this.quote(grams, km));
    this.#paise += this.quote(grams, km);
    return true;
  }

  cancel(id) {
    if (!this.#prices.has(id)) return false;
    this.#paise -= Math.floor(this.#prices.get(id) / 2);
    return this.#prices.delete(id);
  }

  due() {
    return this.#paise;
  }
}

class Dispatcher {
  addPartner(name, partner) {} // TODO
  send(id, grams, km) {
    return "-";
  }

  cancel(id) {
    return false;
  }

  total() {
    return 0;
  }
}

// ---- The program around your classes. ----
class Walker extends Partner {
  jobs = new Map();
  quote(grams, km) {
    return 6 * km + 4 * Math.ceil(grams / 1000);
  }

  book(id, grams, km) {
    if (this.jobs.has(id)) return false;
    this.jobs.set(id, this.quote(grams, km));
    return true;
  }

  cancel(id) {
    return this.jobs.delete(id);
  }

  due() {
    return [...this.jobs.values()].reduce((sum, price) => sum + price, 0);
  }
}

function test(p) {
  const before = p.due();
  for (const [grams, km] of [[1, 1], [1999, 20], [5000, 7], [5001, 21], [20000, 60]]) {
    const price = p.quote(grams, km);
    if (price < 1) return "price";
    if (!p.book("#1", grams, km)) return "refused";
    if (p.due() !== before + price) return "money";
    if (p.book("#1", grams, km)) return "twice";
    if (!p.cancel("#1")) return "refused";
    if (p.due() !== before) return "money";
    if (p.cancel("#1")) return "twice";
  }

  return "ok";
}

function careful(ask) {
  try {
    return ask();
  } catch (e) {
    return "refused";
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const kinds = { cycle: CyclePartner, van: VanPartner, drone: DronePartner, walk: Walker };
const partners = new Map();
const office = new Dispatcher();
for (const row of rows.slice(1)) {
  const [what, name, a, b] = row.trim().split(" ");
  const partner = partners.get(name);
  if (what === "partner") {
    partners.set(name, new kinds[a]());
    office.addPartner(name, partners.get(name));
  } else if (what === "test") out.push(careful(() => test(partner)));
  else if (what === "quote") out.push(careful(() => partner.quote(Number(a), Number(b))));
  else if (what === "due") out.push(partner.due());
  else if (what === "send") out.push(office.send(name, Number(a), Number(b)));
  else if (what === "cancel") out.push(office.cancel(name) ? "yes" : "no");
  else out.push(office.total());
}

console.log(out.join("\n"));
