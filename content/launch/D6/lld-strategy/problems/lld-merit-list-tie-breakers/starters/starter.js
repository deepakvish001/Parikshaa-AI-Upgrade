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
  constructor(subject) {
    super(); // TODO
  }

  compare(a, b) {
    return 0;
  }
}

class ByName extends Rule {
  compare(a, b) {
    return 0;
  }
}

class Reversed extends Rule {
  constructor(rule) {
    super();
  }

  compare(a, b) {
    return 0;
  }
}

class InOrder extends Rule {
  constructor(rules) {
    super();
  }

  compare(a, b) {
    return 0;
  }
}

class MeritList {
  constructor(rule) {}
  add(student) {}
  setRule(rule) {}
  names() {
    return [];
  }

  rank(name) {
    return 0;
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
