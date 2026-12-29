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
  constructor(name, needs) {
    super(); // TODO
  }

  name() {
    return "";
  }

  needs() {
    return new Map();
  }
}

class WithExtra extends Drink {
  constructor(drink, ingredient, amount) {
    super();
  }

  name() {
    return "";
  }

  needs() {
    return new Map();
  }
}

class CoffeeMachine {
  constructor(capacity, lowLevel, watcher) {}
  addDrink(drink) {}
  menu() {
    return [];
  }

  refill(ingredient, amount) {
    return 0;
  }

  left(ingredient) {
    return 0;
  }

  missing(name) {
    return [];
  }

  cups(name) {
    return 0;
  }

  make(name) {
    return "";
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
