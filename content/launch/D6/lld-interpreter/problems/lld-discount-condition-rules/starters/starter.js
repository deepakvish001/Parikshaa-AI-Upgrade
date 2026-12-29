class Order {
  amounts = new Map();
  marks = new Set();
  amount(name) {
    return this.amounts.get(name) ?? 0;
  }

  has(mark) {
    return this.marks.has(mark);
  }
}

class Condition {
  holds(order) {
    throw new Error("write holds in your class");
  }
}

class Above extends Condition {
  constructor(name, limit) {
    super(); // TODO
  }

  holds(order) {
    return false;
  }
}

class Below extends Condition {
  constructor(name, limit) {
    super();
  }

  holds(order) {
    return false;
  }
}

class Marked extends Condition {
  constructor(mark) {
    super();
  }

  holds(order) {
    return false;
  }
}

class Both extends Condition {
  constructor(first, second) {
    super();
  }

  holds(order) {
    return false;
  }
}

class ConditionReader {
  read(text) {
    return new Marked(text);
  }
}

// ---- The program around your classes. ----
class Every extends Condition {
  static asked = 0;
  constructor(step) {
    super();
    this.step = step;
  }

  holds(order) {
    Every.asked++;
    return order.amount("total") % this.step === 0;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const rules = new Map();
let order = new Order();
for (const row of rows.slice(1)) {
  const [name, a, b, ...rest] = row.trim().split(" ");
  if (name === "rule") rules.set(a, new ConditionReader().read([b, ...rest].join(" ")));
  else if (name === "every") rules.set(a, new Every(Number(b)));
  else if (name === "both") rules.set(a, new Both(rules.get(b), rules.get(rest[0])));
  else if (name === "set") order.amounts.set(a, Number(b));
  else if (name === "mark") order.marks.add(a);
  else if (name === "unmark") order.marks.delete(a);
  else if (name === "new") order = new Order();
  else if (name === "check") out.push(rules.get(a).holds(order) ? "yes" : "no");
  else out.push(Every.asked);
}

console.log(out.join("\n"));
