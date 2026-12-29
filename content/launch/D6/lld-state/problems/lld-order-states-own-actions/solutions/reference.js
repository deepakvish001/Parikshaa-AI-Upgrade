// Every state has: name(), actions(), perform(action, order)
class OrderState {
  name() {
    throw new Error("write name in your class");
  }
  actions() {
    throw new Error("write actions in your class");
  }
  perform(action, order) {
    throw new Error("write perform in your class");
  }
}

class FinalState extends OrderState {
  #name;
  constructor(name) {
    super();
    this.#name = name;
  }
  name() {
    return this.#name;
  }
  actions() {
    return [];
  }
}

class PlacedState extends OrderState {
  name() {
    return "placed";
  }
  actions() {
    return ["cancel", "pay"];
  }
  perform(action, order) {
    if (action === "pay") {
      order.moveTo(new PaidState());
      return `paid ${order.amount()}`;
    }
    order.moveTo(new FinalState("cancelled"));
    return "cancelled, nothing to pay back";
  }
}

class PaidState extends OrderState {
  name() {
    return "paid";
  }
  actions() {
    return ["cancel", "ship"];
  }
  perform(action, order) {
    if (action === "ship") {
      order.moveTo(new ShippedState());
      return "on the way";
    }
    order.moveTo(new FinalState("cancelled"));
    return `cancelled, ${order.amount()} paid back`;
  }
}

class ShippedState extends OrderState {
  #missed = 0;
  name() {
    return "shipped";
  }
  actions() {
    return ["deliver", "miss"];
  }
  perform(action, order) {
    if (action === "deliver") {
      order.moveTo(new DeliveredState());
      return "delivered";
    }
    this.#missed += 1;
    if (this.#missed < 3) return `nobody home, try ${this.#missed}`;
    order.moveTo(new FinalState("cancelled"));
    return `sent back, ${order.amount()} paid back`;
  }
}

class DeliveredState extends OrderState {
  name() {
    return "delivered";
  }
  actions() {
    return ["return"];
  }
  perform(action, order) {
    order.moveTo(new FinalState("returned"));
    return `returned, ${order.amount()} paid back`;
  }
}

class Order {
  #amount;
  #state;
  #history = [];
  constructor(amount, start) {
    this.#amount = amount;
    this.moveTo(start);
  }
  amount() {
    return this.#amount;
  }
  state() {
    return this.#state;
  }
  moveTo(state) {
    this.#state = state;
    this.#history.push(state.name());
  }
  actions() {
    return [...this.#state.actions()];
  }
  act(action) {
    if (!this.#state.actions().includes(action)) return `cannot ${action} while ${this.#state.name()}`;
    return this.#state.perform(action, this);
  }
  history() {
    return [...this.#history];
  }
}

// ---- The program around your classes. ----
class DraftState extends OrderState {
  allowed = ["submit"];
  name() {
    return "draft";
  }
  actions() {
    return this.allowed;
  }
  perform(action, order) {
    order.moveTo(new PlacedState());
    return "sent in";
  }
}

class CheckState extends OrderState {
  allowed = ["approve", "note"];
  notes = 0;
  constructor(before) {
    super();
    this.before = before;
  }
  name() {
    return "check";
  }
  actions() {
    return this.allowed;
  }
  perform(action, order) {
    if (action === "note") {
      this.notes += 1;
      return `note ${this.notes}`;
    }
    order.moveTo(this.before);
    return "approved";
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const orders = new Map();
const out = [];
const show = (words) => {
  out.push(words.join(" ") || "-");
  if (!Object.isFrozen(words)) words.length = 0;
};
for (const row of rows.slice(1)) {
  const [name, who, extra] = row.trim().split(" ");
  const order = orders.get(who);
  if (name === "order") orders.set(who, new Order(Number(extra), new PlacedState()));
  else if (name === "draft") orders.set(who, new Order(Number(extra), new DraftState()));
  else if (name === "check") order.moveTo(new CheckState(order.state()));
  else if (name === "act") out.push(order.act(extra));
  else show(name === "actions" ? order.actions() : order.history());
}
console.log(out.join("\n"));
