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
  #name;
  #limit;
  constructor(name, limit) {
    super();
    this.#name = name;
    this.#limit = limit;
  }
  holds(order) {
    return order.amount(this.#name) > this.#limit;
  }
}

class Below extends Condition {
  #name;
  #limit;
  constructor(name, limit) {
    super();
    this.#name = name;
    this.#limit = limit;
  }
  holds(order) {
    return order.amount(this.#name) < this.#limit;
  }
}

class Marked extends Condition {
  #mark;
  constructor(mark) {
    super();
    this.#mark = mark;
  }
  holds(order) {
    return order.has(this.#mark);
  }
}

class Both extends Condition {
  #first;
  #second;
  constructor(first, second) {
    super();
    this.#first = first;
    this.#second = second;
  }
  holds(order) {
    return this.#first.holds(order) && this.#second.holds(order);
  }
}

class ConditionReader {
  read(text) {
    const parts = text.split(" and ").map((part) => this.#part(part.split(" ")));
    return parts.reduce((whole, part) => new Both(whole, part));
  }
  #part([name, sign, number]) {
    if (sign === undefined) return new Marked(name);
    return sign === ">" ? new Above(name, Number(number)) : new Below(name, Number(number));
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
