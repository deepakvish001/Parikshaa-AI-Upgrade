class Ticket {
  #fields;
  constructor(fields) {
    this.#fields = new Map(fields);
  }
  has(field) {
    return this.#fields.has(field);
  }
  get(field) {
    return this.#fields.get(field);
  }
}

class Operator {
  holds(value, number) {
    throw new Error("write holds in your class");
  }
}

class Condition {
  #field;
  #operator;
  #number;
  constructor(field, operator, number) {
    this.#field = field;
    this.#operator = operator;
    this.#number = number;
  }
  holdsFor(ticket) {
    return ticket.has(this.#field) && this.#operator.holds(ticket.get(this.#field), this.#number);
  }
}

class LoadedRule {
  #conditions;
  constructor(name, priority, person, conditions) {
    this.name = name;
    this.priority = priority;
    this.person = person;
    this.#conditions = conditions;
  }
  fits(ticket) {
    return this.#conditions.every((condition) => condition.holdsFor(ticket));
  }
}

class RuleTable {
  #operators = new Map();
  #rules = []; // highest priority first, then as loaded
  addOperator(word, operator) {
    this.#operators.set(word, operator);
  }
  load(text) {
    const [name, priority, person, ...rest] = text.split(" ");
    const conditions = [];
    for (let i = 0; i < rest.length; i += 3) {
      const operator = this.#operators.get(rest[i + 1]);
      if (operator === undefined) return "refused";
      conditions.push(new Condition(rest[i], operator, Number(rest[i + 2])));
    }
    const others = this.#rules.filter((rule) => rule.name !== name);
    const answer = others.length === this.#rules.length ? "added" : "replaced";
    others.push(new LoadedRule(name, Number(priority), person, conditions));
    this.#rules = others.sort((x, y) => y.priority - x.priority);
    return answer;
  }
  decide(ticket) {
    const rule = this.#rules.find((r) => r.fits(ticket));
    return rule === undefined ? "nobody" : rule.person;
  }
}

// ---- The program around your classes. ----
const KINDS = {
  atleast: (value, number) => value >= number,
  atmost: (value, number) => value <= number,
  equal: (value, number) => value === number,
  multiple: (value, number) => value % number === 0,
};

class Kind extends Operator {
  constructor(kind) {
    super();
    this.kind = kind;
  }
  holds(value, number) {
    return KINDS[this.kind](value, number);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const tables = { a: new RuleTable(), b: new RuleTable() };
let table = tables.a;
for (const raw of rows.slice(1)) {
  const row = raw.trim();
  const [word, ...a] = row.split(" ");
  if (word === "use") table = tables[a[0]];
  else if (word === "op") table.addOperator(a[0], new Kind(a[1]));
  else if (word === "load") out.push(table.load(row.slice(5)));
  else {
    const fields = [];
    for (let i = 0; i < a.length; i += 2) fields.push([a[i], Number(a[i + 1])]);
    out.push(table.decide(new Ticket(fields)));
  }
}
console.log(out.join("\n"));
