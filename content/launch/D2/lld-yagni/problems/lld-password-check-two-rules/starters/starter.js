class PasswordRule {
  constructor(name, priority, test) {
    this.name = name;
    this.priority = priority;
    this.test = test;
  }
}

class RuleEngine {
  // Every rule by its name, for all the checkers.
  static #rules = new Map();
  register(rule) {
    RuleEngine.#rules.set(rule.name, rule);
  }

  firstFailure(password) {
    const sorted = [...RuleEngine.#rules.values()].sort((a, b) => a.priority - b.priority);
    const failed = sorted.find((rule) => !rule.test(password));
    return failed ? failed.name : null;
  }
}

class PasswordChecker {
  // TODO: name every problem, and let each checker have its own least
  #engine = new RuleEngine();
  constructor(least) {
    this.#engine.register(new PasswordRule("short", 1, (p) => p.length >= least));
    this.#engine.register(new PasswordRule("no-digit", 2, (p) => /[0-9]/.test(p)));
  }

  problems(password) {
    const failure = this.#engine.firstFailure(password);
    return failure ? [failure] : [];
  }

  isGood(password) {
    return this.#engine.firstFailure(password) === null;
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const pages = new Map();
for (const row of rows.slice(1)) {
  const [command, name, word] = row.trim().split(" ");
  if (command === "page") pages.set(name, new PasswordChecker(Number(word)));
  else if (command === "check") {
    const found = pages.get(name).problems(word);
    out.push(found.join(" ") || "-");
    found.push("seen");
  } else out.push(pages.get(name).isGood(word) ? "yes" : "no");
}

console.log(out.join("\n"));
