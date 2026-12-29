class Student {
  #marks;
  constructor(name, maths, science, age) {
    this.name = name;
    this.age = age;
    this.#marks = { maths, science, total: maths + science };
  }
  marks(subject) {
    return this.#marks[subject];
  }
}

class Rule {
  compare(a, b) {
    throw new Error("write compare in your class");
  }
}

class HigherMarks extends Rule {
  #subject;
  constructor(subject) {
    super();
    this.#subject = subject;
  }
  compare(a, b) {
    return b.marks(this.#subject) - a.marks(this.#subject);
  }
}

class ByName extends Rule {
  compare(a, b) {
    return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
  }
}

class Reversed extends Rule {
  #rule;
  constructor(rule) {
    super();
    this.#rule = rule;
  }
  compare(a, b) {
    return this.#rule.compare(b, a);
  }
}

class InOrder extends Rule {
  #rules;
  constructor(rules) {
    super();
    this.#rules = [...rules];
  }
  compare(a, b) {
    for (const rule of this.#rules) {
      const answer = rule.compare(a, b);
      if (answer !== 0) return answer;
    }
    return 0;
  }
}

class MeritList {
  #rule;
  #students = [];
  constructor(rule) {
    this.#rule = rule;
  }
  add(student) {
    this.#students.push(student);
  }
  setRule(rule) {
    this.#rule = rule;
  }
  names() {
    return [...this.#students].sort((a, b) => this.#rule.compare(a, b)).map((s) => s.name);
  }
  rank(name) {
    const me = this.#students.find((s) => s.name === name);
    if (me === undefined) return 0;
    return 1 + this.#students.filter((s) => this.#rule.compare(s, me) < 0).length;
  }
}

// ---- The program around your classes. ----
class Younger extends Rule {
  compare(a, b) {
    return a.age - b.age;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const merit = new MeritList(new InOrder([]));
let parts = [];
for (const row of rows.slice(1)) {
  const [name, a, ...rest] = row.trim().split(" ");
  const [b, c, d] = rest.map(Number);
  if (name === "add") merit.add(new Student(a, b, c, d));
  else if (name === "marks") parts.push(new HigherMarks(a));
  else if (name === "byname") parts.push(new ByName());
  else if (name === "younger") parts.push(new Younger());
  else if (name === "flip") parts.push(new Reversed(parts.pop()));
  else if (name === "pack") parts = [new InOrder(parts)];
  else if (name === "clear") parts.length = 0;
  else if (name === "use") merit.setRule(new InOrder(parts));
  else if (name === "names") out.push(merit.names().join(" ") || "-");
  else out.push(merit.rank(a));
}
console.log(out.join("\n"));
