class Till {
  charge(table, rupees) {
    throw new Error("write charge in your class");
  }
}

class Shared {
  static prices = new Map();
  static waiting = [];
  static dues = new Map();
  static cash = 0;
}

class Menu {
  // TODO: give every object its own data, and let Shared go
  setPrice(dish, rupees) {
    Shared.prices.set(dish, rupees);
  }

  remove(dish) {
    return Shared.prices.delete(dish);
  }

  price(dish) {
    return Shared.prices.get(dish) ?? -1;
  }
}

class Cashier extends Till {
  charge(table, rupees) {
    Shared.dues.set(table, this.due(table) + rupees);
  }

  due(table) {
    return Shared.dues.get(table) ?? 0;
  }

  pay(table) {
    const rupees = this.due(table);
    Shared.dues.delete(table);
    Shared.cash += rupees;
    return rupees;
  }

  cash() {
    return Shared.cash;
  }
}

class Kitchen {
  constructor(menu, till, size) {
    this.size = size;
  }

  order(table, dish) {
    if (!Shared.prices.has(dish)) return "unknown";
    if (Shared.waiting.length >= this.size) return "full";
    Shared.waiting.push({ table, dish, rupees: Shared.prices.get(dish) });
    return "ok";
  }

  cookNext() {
    if (Shared.waiting.length === 0) return "-";
    const { table, dish, rupees } = Shared.waiting.shift();
    Shared.dues.set(table, (Shared.dues.get(table) ?? 0) + rupees);
    return `${table} ${dish}`;
  }

  cancel(table) {
    const before = Shared.waiting.length;
    Shared.waiting = Shared.waiting.filter((w) => w.table !== table);
    return before - Shared.waiting.length;
  }

  waiting() {
    return Shared.waiting.length;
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
