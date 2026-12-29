class Form {
  constructor(name, age, plan) {
    this.name = name;
    this.age = age;
    this.plan = plan;
  }
}

class Rule {
  problem(form) {
    throw new Error("write problem in your class");
  }
}

class Step {
  name() {
    throw new Error("write name in your class");
  }
  run(number, form) {
    throw new Error("write run in your class");
  }
}

class Audit {
  write(line) {
    throw new Error("write write in your class");
  }
}

class NameRule extends Rule {
  #least;
  constructor(least) {
    super();
    this.#least = least;
  }
  problem(form) {
    return form.name.length < this.#least ? "short" : "";
  }
}

class AgeRule extends Rule {
  #least;
  #most;
  constructor(least, most) {
    super();
    this.#least = least;
    this.#most = most;
  }
  problem(form) {
    if (form.age < this.#least) return "young";
    return form.age > this.#most ? "old" : "";
  }
}

class MemberBook {
  #forms = new Map();
  has(name) {
    return this.#forms.has(name);
  }
  add(form) {
    this.#forms.set(form.name, form);
    return this.#forms.size;
  }
  count() {
    return this.#forms.size;
  }
}

class SignUp {
  #book;
  #audit;
  #rules = [];
  #steps = [];
  #waiting = [];
  constructor(book, audit) {
    this.#book = book;
    this.#audit = audit;
  }
  addRule(rule) {
    this.#rules.push(rule);
  }
  addStep(step) {
    this.#steps.push(step);
  }
  join(form) {
    const problems = this.#problems(form);
    if (problems) {
      this.#note(`refuse ${form.name} ${problems}`);
      return `refused ${problems}`;
    }
    const number = this.#book.add(form);
    this.#note(`join ${form.name} ${number}`);
    const late = [];
    for (const step of this.#steps) {
      const work = { step, number, form };
      if (this.#works(work)) continue;
      this.#note(`late ${step.name()} ${form.name}`);
      this.#waiting.push(work);
      late.push(step.name());
    }
    return `member ${number}` + (late.length ? ` late ${late.join(" ")}` : "");
  }
  retry() {
    const before = this.#waiting;
    this.#waiting = [];
    for (const work of before) {
      if (this.#works(work)) this.#note(`done ${work.step.name()} ${work.form.name}`);
      else this.#waiting.push(work);
    }
    return before.length - this.#waiting.length;
  }
  #problems(form) {
    const words = this.#rules.map((rule) => rule.problem(form));
    if (this.#book.has(form.name)) words.push("taken");
    return words.filter((w) => w !== "").join(" ");
  }
  #works({ step, number, form }) {
    try {
      step.run(number, form);
      return true;
    } catch {
      return false;
    }
  }
  #note(line) {
    try {
      this.#audit.write(line);
    } catch {
      // a lost line must not stop a sign-up
    }
  }
}

// ---- The program around your classes. ----
const out = [];
const broken = new Set();

class PlanRule extends Rule {
  constructor(plan) {
    super();
    this.plan = plan;
  }
  problem(form) {
    return form.plan === this.plan ? "full" : "";
  }
}

class LoudStep extends Step {
  constructor(part) {
    super();
    this.part = part;
  }
  name() {
    return this.part;
  }
  run(number, form) {
    if (broken.has(this.part)) throw new Error(this.part + " is down");
    out.push(`${this.part} ${form.name} ${number}`);
  }
}

class LoudAudit extends Audit {
  write(line) {
    if (broken.has("audit")) throw new Error("audit is down");
    out.push(`audit: ${line}`);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const book = new MemberBook();
const audit = new LoudAudit();
const desks = { gate: new SignUp(book, audit), web: new SignUp(book, audit) };
for (const row of rows.slice(1)) {
  const [name, first, ...a] = row.trim().split(" ");
  const desk = desks[first];
  if (name === "rule") {
    if (a[0] === "name") desk.addRule(new NameRule(Number(a[1])));
    else if (a[0] === "age") desk.addRule(new AgeRule(Number(a[1]), Number(a[2])));
    else desk.addRule(new PlanRule(a[1]));
  } else if (name === "step") desk.addStep(new LoudStep(a[0]));
  else if (name === "break") broken.add(first);
  else if (name === "mend") broken.delete(first);
  else if (name === "join") {
    const answer = desk.join(new Form(a[0], Number(a[1]), a[2]));
    out.push(answer);
  } else if (name === "retry") {
    const done = desk.retry();
    out.push(done);
  } else out.push(book.count());
}
console.log(out.join("\n"));
