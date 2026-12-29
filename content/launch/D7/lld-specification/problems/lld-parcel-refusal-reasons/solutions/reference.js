class Parcel {
  #facts;
  constructor(weight, length, value) {
    this.#facts = { weight, length, value };
  }
  get(field) {
    return this.#facts[field];
  }
}

class Rule {
  reasons(parcel) {
    throw new Error("write reasons in your class");
  }
}

class AtMost extends Rule {
  #field;
  #limit;
  #reason;
  constructor(field, limit, reason) {
    super();
    this.#field = field;
    this.#limit = limit;
    this.#reason = reason;
  }
  reasons(parcel) {
    return parcel.get(this.#field) <= this.#limit ? [] : [this.#reason];
  }
}

class Every extends Rule {
  #rules;
  constructor(rules) {
    super();
    this.#rules = [...rules];
  }
  reasons(parcel) {
    return [...new Set(this.#rules.flatMap((rule) => rule.reasons(parcel)))];
  }
}

class OneOf extends Rule {
  #rules;
  constructor(rules) {
    super();
    this.#rules = [...rules];
  }
  reasons(parcel) {
    const parts = this.#rules.map((rule) => rule.reasons(parcel));
    return parts.some((part) => part.length === 0) ? [] : [...new Set(parts.flat())];
  }
}

class Not extends Rule {
  #rule;
  #reason;
  constructor(rule, reason) {
    super();
    this.#rule = rule;
    this.#reason = reason;
  }
  reasons(parcel) {
    return this.#rule.reasons(parcel).length > 0 ? [] : [this.#reason];
  }
}

// ---- The program around your classes. ----
class Notice extends Rule {
  board = [];
  reasons(parcel) {
    return this.board;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const rules = new Map();
let parcel = new Parcel(0, 0, 0);
for (const row of rows.slice(1)) {
  const [word, name, ...a] = row.trim().split(" ");
  if (word === "parcel") parcel = new Parcel(+name, +a[0], +a[1]);
  else if (word === "most") rules.set(name, new AtMost(a[0], +a[1], a[2]));
  else if (word === "every" || word === "oneof") {
    const parts = a.slice(1).map((r) => rules.get(r));
    rules.set(name, word === "every" ? new Every(parts) : new OneOf(parts));
  } else if (word === "not") rules.set(name, new Not(rules.get(a[0]), a[1]));
  else if (word === "notice") rules.set(name, new Notice());
  else if (word === "put") rules.get(name).board.push(a[0]);
  else if (word === "wipe") rules.get(name).board.length = 0;
  else {
    const answer = rules.get(name).reasons(parcel);
    out.push(answer.join(" ") || "-");
    answer.length = 0;
  }
}
console.log(out.join("\n"));
