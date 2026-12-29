class Student {
  #facts;
  constructor(marks, income, distance) {
    this.#facts = { marks, income, distance };
  }
  get(field) {
    return this.#facts[field];
  }
}

class Rule {
  passes(student) {
    throw new Error("write passes in your class");
  }
}

class AtLeast extends Rule {
  #field;
  #least;
  constructor(field, least) {
    super();
    this.#field = field;
    this.#least = least;
  }
  passes(student) {
    return student.get(this.#field) >= this.#least;
  }
}

class AllOf extends Rule {
  #rules;
  constructor(rules) {
    super();
    this.#rules = [...rules];
  }
  passes(student) {
    return this.#rules.every((rule) => rule.passes(student));
  }
}

class AnyOf extends Rule {
  #rules;
  constructor(rules) {
    super();
    this.#rules = [...rules];
  }
  passes(student) {
    return this.#rules.some((rule) => rule.passes(student));
  }
}

class Not extends Rule {
  #rule;
  constructor(rule) {
    super();
    this.#rule = rule;
  }
  passes(student) {
    return !this.#rule.passes(student);
  }
}

// ---- The program around your classes. ----
const asked = [];

class Below extends Rule {
  constructor(name, field, limit) {
    super();
    Object.assign(this, { name, field, limit });
  }
  passes(student) {
    asked.push(this.name);
    return student.get(this.field) < this.limit;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const rules = new Map();
const lists = new Map();
let student = new Student(0, 0, 0);
for (const row of rows.slice(1)) {
  const [word, name, ...a] = row.trim().split(" ");
  if (word === "student") student = new Student(+name, +a[0], +a[1]);
  else if (word === "least") rules.set(name, new AtLeast(a[0], +a[1]));
  else if (word === "below") rules.set(name, new Below(name, a[0], +a[1]));
  else if (word === "all" || word === "any") {
    const parts = a.slice(1).map((r) => rules.get(r));
    lists.set(name, parts);
    rules.set(name, word === "all" ? new AllOf(parts) : new AnyOf(parts));
  } else if (word === "not") rules.set(name, new Not(rules.get(a[0])));
  else if (word === "more") lists.get(name).push(rules.get(a[0]));
  else {
    asked.length = 0;
    const answer = rules.get(name).passes(student) ? "yes" : "no";
    out.push(`${answer} ${asked.join(" ") || "-"}`);
  }
}
console.log(out.join("\n"));
