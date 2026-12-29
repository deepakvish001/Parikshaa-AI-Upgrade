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

class NumberRule extends Rule {
  #number;
  constructor(number) {
    super();
    this.#number = number;
  }
  value() {
    return this.#number;
  }
}

class Variable extends Rule {
  #name;
  #place;
  constructor(name, place) {
    super();
    this.#name = name;
    this.#place = place;
  }
  value(variables) {
    if (!variables.has(this.#name)) throw new RuleError(this.#place, "variable");
    return variables.get(this.#name);
  }
}

class Call extends Rule {
  #helper;
  #parts;
  constructor(helper, parts) {
    super();
    this.#helper = helper;
    this.#parts = parts;
  }
  value(variables) {
    return this.#helper.answer(this.#parts.map((part) => part.value(variables)));
  }
}

class And extends Rule {
  #left;
  #right;
  constructor(left, right) {
    super();
    this.#left = left;
    this.#right = right;
  }
  value(variables) {
    return this.#left.value(variables) !== 0 && this.#right.value(variables) !== 0 ? 1 : 0;
  }
}

class Or extends Rule {
  #left;
  #right;
  constructor(left, right) {
    super();
    this.#left = left;
    this.#right = right;
  }
  value(variables) {
    return this.#left.value(variables) !== 0 || this.#right.value(variables) !== 0 ? 1 : 0;
  }
}

const WORK = {
  "+": (a, b) => a + b,
  "-": (a, b) => a - b,
  "<": (a, b) => (a < b ? 1 : 0),
  ">": (a, b) => (a > b ? 1 : 0),
  "=": (a, b) => (a === b ? 1 : 0),
};

class Sum extends Rule {
  #work;
  #left;
  #right;
  constructor(sign, left, right) {
    super();
    this.#work = WORK[sign];
    this.#left = left;
    this.#right = right;
  }
  value(variables) {
    return this.#work(this.#left.value(variables), this.#right.value(variables));
  }
}

const LEVELS = [["or"], ["and"], ["<", ">", "="], ["+", "-"]];

class WordReader {
  #words;
  #helpers;
  #at = 0;
  constructor(words, helpers) {
    this.#words = words;
    this.#helpers = helpers;
  }
  whole() {
    const rule = this.#level(0);
    if (this.#at < this.#words.length) this.#fail();
    return rule;
  }
  #peek() {
    return this.#words[this.#at] ?? "";
  }
  #fail() {
    throw new RuleError(this.#at + 1, "unexpected");
  }
  #expect(word) {
    if (this.#peek() !== word) this.#fail();
    this.#at++;
  }
  #level(k) {
    if (k === LEVELS.length) return this.#piece();
    let rule = this.#level(k + 1);
    while (LEVELS[k].includes(this.#peek())) {
      const sign = this.#words[this.#at++];
      const right = this.#level(k + 1);
      if (sign === "or") rule = new Or(rule, right);
      else if (sign === "and") rule = new And(rule, right);
      else rule = new Sum(sign, rule, right);
    }
    return rule;
  }
  #piece() {
    const word = this.#peek();
    if (word === "(") {
      this.#at++;
      const rule = this.#level(0);
      this.#expect(")");
      return rule;
    }
    if (!/^[a-z0-9]+$/.test(word) || word === "and" || word === "or") this.#fail();
    const place = ++this.#at;
    if (/^\d/.test(word)) return new NumberRule(Number(word));
    return this.#peek() === "(" ? this.#call(word, place) : new Variable(word, place);
  }
  #call(name, place) {
    const helper = this.#helpers.get(name);
    if (helper === undefined) throw new RuleError(place, "helper");
    const parts = [];
    this.#expect("(");
    if (this.#peek() !== ")") {
      parts.push(this.#level(0));
      while (this.#peek() === ",") {
        this.#at++;
        parts.push(this.#level(0));
      }
    }
    this.#expect(")");
    if (parts.length !== helper.inputs()) throw new RuleError(place, "inputs");
    return new Call(helper, parts);
  }
}

class RuleBook {
  #helpers = new Map();
  addHelper(name, helper) {
    this.#helpers.set(name, helper);
  }
  read(text) {
    return new WordReader(text.split(" "), this.#helpers).whole();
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
