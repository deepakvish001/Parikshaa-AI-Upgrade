class Screen {
  show(text) {
    throw new Error("write show in your class");
  }
}

class EventBus {
  #listeners = new Map();
  #queue = [];
  #busy = false;
  subscribe(topic, listener) {
    if (!this.#listeners.has(topic)) this.#listeners.set(topic, []);
    this.#listeners.get(topic).push(listener);
  }

  publish(topic, text) {
    this.#queue.push({ topic, text });
    if (this.#busy) return;
    this.#busy = true;
    while (this.#queue.length > 0) {
      const event = this.#queue.shift();
      for (const listener of this.#listeners.get(event.topic) || []) listener(event);
    }

    this.#busy = false;
  }
}

class Kitchen {
  #bus = new EventBus();
  #dishes = new Map();
  #last = 0;
  constructor(screen) {
    for (const topic of ["order.new", "order.ready", "order.cancel", "kitchen.clear"]) {
      this.#bus.subscribe(topic, (event) => {
        screen.show(event.text);
      });
    }
  }

  order(dish) {
    this.#last++;
    this.#dishes.set(this.#last, dish);
    this.#bus.publish("order.new", `new ${this.#last} ${dish}`);
    return this.#last;
  }

  ready(number) {
    if (!this.#dishes.has(number)) return "none";
    const dish = this.#dishes.get(number);
    this.#dishes.delete(number);
    this.#bus.publish("order.ready", `ready ${number} ${dish}`);
    if (this.#dishes.size === 0) this.#bus.publish("kitchen.clear", "all clear");
    return "served"; // TODO: the screen may answer false
  }

  cancel(number) {
    if (!this.#dishes.has(number)) return "none";
    const dish = this.#dishes.get(number);
    this.#dishes.delete(number);
    this.#bus.publish("order.cancel", `cancel ${number} ${dish}`);
    if (this.#dishes.size === 0) this.#bus.publish("kitchen.clear", "all clear");
    return "cancelled";
  }

  openOrders() {
    return [...this.#dishes.keys()];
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
