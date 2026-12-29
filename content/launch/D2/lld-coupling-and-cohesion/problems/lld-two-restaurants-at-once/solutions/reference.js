class Till {
  charge(table, rupees) {
    throw new Error("write charge in your class");
  }
}

class Menu {
  #prices = new Map();
  setPrice(dish, rupees) {
    this.#prices.set(dish, rupees);
  }
  remove(dish) {
    return this.#prices.delete(dish);
  }
  price(dish) {
    return this.#prices.get(dish) ?? -1;
  }
}

class Cashier extends Till {
  #dues = new Map();
  #cash = 0;
  charge(table, rupees) {
    this.#dues.set(table, this.due(table) + rupees);
  }
  due(table) {
    return this.#dues.get(table) ?? 0;
  }
  pay(table) {
    const rupees = this.due(table);
    this.#dues.delete(table);
    this.#cash += rupees;
    return rupees;
  }
  cash() {
    return this.#cash;
  }
}

class Kitchen {
  #menu;
  #till;
  #size;
  #waiting = [];
  constructor(menu, till, size) {
    this.#menu = menu;
    this.#till = till;
    this.#size = size;
  }
  order(table, dish) {
    const rupees = this.#menu.price(dish);
    if (rupees < 0) return "unknown";
    if (this.#waiting.length >= this.#size) return "full";
    this.#waiting.push({ table, dish, rupees });
    return "ok";
  }
  cookNext() {
    if (this.#waiting.length === 0) return "-";
    const { table, dish, rupees } = this.#waiting.shift();
    this.#till.charge(table, rupees);
    return `${table} ${dish}`;
  }
  cancel(table) {
    const before = this.#waiting.length;
    this.#waiting = this.#waiting.filter((w) => w.table !== table);
    return before - this.#waiting.length;
  }
  waiting() {
    return this.#waiting.length;
  }
}

// ---- The program around your classes. ----
const out = [];

class Diary extends Till {
  constructor(name) {
    super();
    this.name = name;
  }
  charge(table, rupees) {
    out.push(`${this.name}: ${table} ${rupees}`);
  }
}

const menus = new Map();
const tills = new Map();
const kitchens = new Map();
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
for (const row of rows.slice(1)) {
  const [kind, name, a, b, c] = row.trim().split(" ");
  if (kind === "menu") menus.set(name, new Menu());
  else if (kind === "cashier") tills.set(name, new Cashier());
  else if (kind === "diary") tills.set(name, new Diary(name));
  else if (kind === "kitchen") kitchens.set(name, new Kitchen(menus.get(a), tills.get(b), Number(c)));
  else if (kind === "price") menus.get(name).setPrice(a, Number(b));
  else if (kind === "remove") out.push(menus.get(name).remove(a) ? "ok" : "unknown");
  else if (kind === "ask") out.push(menus.get(name).price(a));
  else if (kind === "order") out.push(kitchens.get(name).order(Number(a), b));
  else if (kind === "cook") out.push(kitchens.get(name).cookNext());
  else if (kind === "cancel") out.push(kitchens.get(name).cancel(Number(a)));
  else if (kind === "waiting") out.push(kitchens.get(name).waiting());
  else if (kind === "due") out.push(tills.get(name).due(Number(a)));
  else if (kind === "pay") out.push(tills.get(name).pay(Number(a)));
  else out.push(tills.get(name).cash());
}
console.log(out.join("\n"));
