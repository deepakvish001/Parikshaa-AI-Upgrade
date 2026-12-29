class Drink {
  name() {
    throw new Error("write name in your class");
  }
  // a Map from ingredient to amount
  needs() {
    throw new Error("write needs in your class");
  }
}

class Watcher {
  low(ingredient, left) {
    throw new Error("write low in your class");
  }
}

class BaseDrink extends Drink {
  #name;
  #needs;
  constructor(name, needs) {
    super();
    this.#name = name;
    this.#needs = new Map(needs);
  }
  name() {
    return this.#name;
  }
  needs() {
    return new Map(this.#needs);
  }
}

class WithExtra extends Drink {
  #drink;
  #ingredient;
  #amount;
  constructor(drink, ingredient, amount) {
    super();
    this.#drink = drink;
    this.#ingredient = ingredient;
    this.#amount = amount;
  }
  name() {
    return `${this.#drink.name()}-${this.#ingredient}`;
  }
  needs() {
    const needs = this.#drink.needs();
    needs.set(this.#ingredient, (needs.get(this.#ingredient) ?? 0) + this.#amount);
    return needs;
  }
}

class CoffeeMachine {
  #capacity;
  #lowLevel;
  #watcher;
  #menu = new Map();
  #tanks = new Map();
  constructor(capacity, lowLevel, watcher) {
    this.#capacity = capacity;
    this.#lowLevel = lowLevel;
    this.#watcher = watcher;
  }
  addDrink(drink) {
    this.#menu.set(drink.name(), drink);
  }
  menu() {
    return [...this.#menu.keys()];
  }
  refill(ingredient, amount) {
    const fits = Math.min(amount, this.#capacity - this.left(ingredient));
    this.#tanks.set(ingredient, this.left(ingredient) + fits);
    return fits;
  }
  left(ingredient) {
    return this.#tanks.get(ingredient) ?? 0;
  }
  missing(name) {
    if (!this.#menu.has(name)) return [];
    const needs = this.#menu.get(name).needs();
    return [...needs.keys()].filter((i) => this.left(i) < needs.get(i)).sort();
  }
  cups(name) {
    if (!this.#menu.has(name)) return 0;
    const needs = [...this.#menu.get(name).needs()];
    return Math.min(...needs.map(([i, amount]) => Math.floor(this.left(i) / amount)));
  }
  make(name) {
    if (!this.#menu.has(name)) return "unknown";
    if (this.missing(name).length > 0) return "short";
    const needs = this.#menu.get(name).needs();
    for (const [ingredient, amount] of needs) this.#tanks.set(ingredient, this.left(ingredient) - amount);
    for (const ingredient of [...needs.keys()].sort()) {
      const left = this.left(ingredient);
      if (left < this.#lowLevel && left + needs.get(ingredient) >= this.#lowLevel) this.#watcher.low(ingredient, left);
    }
    return "ok";
  }
}

// ---- The program around your classes. ----
class DoubleDrink extends Drink {
  constructor(drink) {
    super();
    this.drink = drink;
  }
  name() {
    return "double-" + this.drink.name();
  }
  needs() {
    const needs = this.drink.needs();
    for (const [ingredient, amount] of needs) needs.set(ingredient, amount * 2);
    return needs;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const recipe = new Map();
let drinks, machine, making;

class Printer extends Watcher {
  low(ingredient, left) {
    out.push(`low ${ingredient} ${left} cups ${machine.cups(making)}`);
  }
}

function add(key, drink) {
  drinks.set(key, drink);
  machine.addDrink(drink);
}

for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "new") {
    drinks = new Map();
    machine = new CoffeeMachine(Number(a[0]), Number(a[1]), new Printer());
  } else if (name === "drink") {
    recipe.clear();
    for (let i = 2; i < a.length; i += 2) recipe.set(a[i], Number(a[i + 1]));
    add(a[0], new BaseDrink(a[0], recipe));
  } else if (name === "extra") add(`${a[0]}-${a[1]}`, new WithExtra(drinks.get(a[0]), a[1], Number(a[2])));
  else if (name === "double") add("double-" + a[0], new DoubleDrink(drinks.get(a[0])));
  else if (name === "refill") out.push(machine.refill(a[0], Number(a[1])));
  else if (name === "left") out.push(machine.left(a[0]));
  else if (name === "menu") out.push(machine.menu().join(" ") || "-");
  else if (name === "missing") out.push(machine.missing(a[0]).join(" ") || "-");
  else if (name === "cups") out.push(machine.cups(a[0]));
  else {
    making = a[0];
    const word = machine.make(making);
    out.push(word);
  }
}
console.log(out.join("\n"));
