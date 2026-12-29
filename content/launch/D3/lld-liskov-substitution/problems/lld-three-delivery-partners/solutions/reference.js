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

class LedgerPartner extends Partner {
  #open = new Map();
  #due = 0;
  book(id, grams, km) {
    if (this.#open.has(id)) return false;
    const price = this.quote(grams, km);
    this.#open.set(id, price);
    this.#due += price;
    return true;
  }
  cancel(id) {
    if (!this.#open.has(id)) return false;
    this.#due -= this.#open.get(id);
    return this.#open.delete(id);
  }
  due() {
    return this.#due;
  }
}

class CyclePartner extends LedgerPartner {
  quote(grams, km) {
    return Math.ceil(grams / 5000) * (10 + 2 * km);
  }
}

class VanPartner extends LedgerPartner {
  quote(grams, km) {
    return 60 + km + 4 * Math.ceil(Math.max(grams, 2000) / 1000);
  }
}

class DronePartner extends LedgerPartner {
  quote(grams, km) {
    const paise = 2550 * Math.ceil(km / 20) + grams;
    return Math.ceil(paise / 100);
  }
}

class Dispatcher {
  #partners = new Map();
  #sent = new Map();
  addPartner(name, partner) {
    this.#partners.set(name, partner);
  }
  send(id, grams, km) {
    if (this.#sent.has(id)) return "-";
    let best = "-";
    let least = Infinity;
    for (const [name, partner] of this.#partners) {
      const price = partner.quote(grams, km);
      if (price < least) [best, least] = [name, price];
    }
    if (best === "-") return best;
    this.#partners.get(best).book(id, grams, km);
    this.#sent.set(id, this.#partners.get(best));
    return best;
  }
  cancel(id) {
    const partner = this.#sent.get(id);
    this.#sent.delete(id);
    return partner !== undefined && partner.cancel(id);
  }
  total() {
    return [...this.#partners.values()].reduce((sum, p) => sum + p.due(), 0);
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
