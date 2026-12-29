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

class RuleTable {
  addOperator(word, operator) {} // TODO
  load(text) {
    return "";
  }

  decide(ticket) {
    return "";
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
