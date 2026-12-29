class Screen {
  show(text) {
    throw new Error("write show in your class");
  }
}

class Kitchen {
  #screen;
  #dishes = new Map();
  #last = 0;
  constructor(screen) {
    this.#screen = screen;
  }
  order(dish) {
    this.#last++;
    this.#dishes.set(this.#last, dish);
    this.#screen.show(`new ${this.#last} ${dish}`);
    return this.#last;
  }
  ready(number) {
    if (!this.#dishes.has(number)) return "none";
    if (!this.#screen.show(`ready ${number} ${this.#dishes.get(number)}`)) return "waiting";
    this.#close(number);
    return "served";
  }
  cancel(number) {
    if (!this.#dishes.has(number)) return "none";
    this.#screen.show(`cancel ${number} ${this.#dishes.get(number)}`);
    this.#close(number);
    return "cancelled";
  }
  openOrders() {
    return [...this.#dishes.keys()];
  }
  #close(number) {
    this.#dishes.delete(number);
    if (this.#dishes.size === 0) this.#screen.show("all clear");
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
class WallScreen extends Screen {
  constructor(name) {
    super();
    this.name = name;
    this.watched = true;
  }
  show(text) {
    out.push(`[${this.name}] ${text}`);
    return this.watched;
  }
}

const screens = new Map();
const kitchens = new Map();
for (const row of rows.slice(1)) {
  const [command, name, word] = row.trim().split(" ");
  if (command === "kitchen") {
    screens.set(name, new WallScreen(name));
    kitchens.set(name, new Kitchen(screens.get(name)));
    continue;
  }
  const kitchen = kitchens.get(name);
  if (command === "look") screens.get(name).watched = word === "yes";
  else if (command === "order") out.push(kitchen.order(word));
  else if (command === "ready") out.push(kitchen.ready(Number(word)));
  else if (command === "cancel") out.push(kitchen.cancel(Number(word)));
  else out.push(kitchen.openOrders().join(" ") || "-");
}
console.log(out.join("\n"));
