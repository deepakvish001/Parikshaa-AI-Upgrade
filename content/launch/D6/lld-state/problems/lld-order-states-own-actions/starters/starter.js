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

class PlacedState extends OrderState {
  name() {
    return "placed";
  }

  actions() {
    return []; // TODO: this state, the states after it, and the order
  }

  perform(action, order) {
    return "";
  }
}

class Order {
  constructor(amount, start) {}
  amount() {
    return 0;
  }

  state() {
    return null;
  }

  moveTo(state) {}
  actions() {
    return [];
  }

  act(action) {
    return "";
  }

  history() {
    return [];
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
