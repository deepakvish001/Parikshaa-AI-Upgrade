class Validator {
  problem(text) {
    throw new Error("write problem in your class");
  }
}

class MinLength extends Validator {
  constructor(least) {
    super(); // TODO
  }

  problem(text) {
    return "";
  }
}

class OnlyDigits extends Validator {
  problem(text) {
    return "";
  }
}

class OneOf extends Validator {
  constructor(words) {
    super();
  }

  problem(text) {
    return "";
  }
}

class Form {
  addRule(field, validator) {}
  // values is a Map
  check(values) {
    return [];
  }
}

// ---- The program around your classes. ----
class Fresh extends Validator {
  constructor() {
    super();
    this.seen = new Set();
  }

  problem(text) {
    if (this.seen.has(text)) return "used";
    this.seen.add(text);
    return "";
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const fresh = new Fresh();
const values = new Map();
let form = new Form();
let words = [];
for (const row of rows.slice(1)) {
  const [name, field, ...rest] = row.trim().split(" ");
  if (name === "new") form = new Form();
  else if (name === "min") form.addRule(field, new MinLength(Number(rest[0])));
  else if (name === "digits") form.addRule(field, new OnlyDigits());
  else if (name === "oneof") {
    words = rest.slice(1);
    form.addRule(field, new OneOf(words));
  } else if (name === "extra") words.push(field);
  else if (name === "fresh") form.addRule(field, fresh);
  else if (name === "set") values.set(field, rest[0]);
  else if (name === "clear") values.clear();
  else out.push(form.check(values).join(" ") || "-");
}

console.log(out.join("\n"));
