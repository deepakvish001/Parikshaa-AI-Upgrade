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
  constructor(least) {
    super(); // TODO
  }

  problem(form) {
    return "";
  }
}

class AgeRule extends Rule {
  constructor(least, most) {
    super();
  }

  problem(form) {
    return "";
  }
}

class MemberBook {
  has(name) {
    return false;
  }

  add(form) {
    return 0;
  }

  count() {
    return 0;
  }
}

// The old sign-up: rules, members, steps and audit in one place.
class SignUp {
  #audit;
  #members = [];
  #steps = [];
  constructor(book, audit) {
    this.#audit = audit;
  }

  addRule(rule) {} // the rules are still written into join
  addStep(step) {
    this.#steps.push(step);
  }

  join(form) {
    // rules
    if (form.name.length < 3) {
      this.#audit.write(`refuse ${form.name} short`);
      return "refused short";
    }

    if (form.age < 12) {
      this.#audit.write(`refuse ${form.name} young`);
      return "refused young";
    }

    if (form.age > 80) {
      this.#audit.write(`refuse ${form.name} old`);
      return "refused old";
    }

    for (const member of this.#members) {
      if (member.name === form.name) {
        this.#audit.write(`refuse ${form.name} taken`);
        return "refused taken";
      }
    }

    // account
    this.#members.push(form);
    const number = this.#members.length;
    this.#audit.write(`join ${form.name} ${number}`);
    // welcome
    for (const step of this.#steps) step.run(number, form);
    return `member ${number}`;
  }

  retry() {
    return 0;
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
