class RuleError extends Error {
  constructor(place, reason) {
    super(`${place} ${reason}`);
    this.place = place;
    this.reason = reason;
  }
}

class Helper {
  inputs() {
    throw new Error("write inputs in your class");
  }

  answer(values) {
    throw new Error("write answer in your class");
  }
}

// value(variables) takes a Map from names to numbers.
class Rule {
  value(variables) {
    throw new Error("write value in your class");
  }
}

class RuleBook {
  addHelper(name, helper) {} // TODO
  read(text) {
    throw new RuleError(1, "unexpected");
  }
}

// ---- The program around your classes. ----
class Ready extends Helper {
  constructor(kind) {
    super();
    this.kind = kind;
    this.now = 0;
  }

  inputs() {
    return ["tick", "twice", "max", "mid"].indexOf(this.kind);
  }

  answer(values) {
    if (this.kind === "tick") return ++this.now;
    if (this.kind === "twice") return 2 * values[0];
    return [...values].sort((a, b) => a - b)[1];
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const books = { a: new RuleBook(), b: new RuleBook() };
const rules = new Map();
const variables = new Map();
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  try {
    if (name === "helper") books[a[0]].addHelper(a[1], new Ready(a[2]));
    else if (name === "set") variables.set(a[0], Number(a[1]));
    else if (name === "drop") variables.delete(a[0]);
    else if (name === "rule") {
      rules.set(a[0], books[a[1]].read(a.slice(2).join(" ")));
      out.push("ok");
    } else out.push(rules.has(a[0]) ? rules.get(a[0]).value(variables) : "none");
  } catch (error) {
    if (!(error instanceof RuleError)) throw error;
    out.push(`${error.place} ${error.reason}`);
  }
}

console.log(out.join("\n"));
