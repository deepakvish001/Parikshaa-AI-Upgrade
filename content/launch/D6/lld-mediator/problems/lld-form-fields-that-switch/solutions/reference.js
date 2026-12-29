// A Mediator has changed(name), a Rule has allows(value).
class Mediator {
  changed(name) {
    throw new Error("write changed in your class");
  }
}

class Rule {
  allows(value) {
    throw new Error("write allows in your class");
  }
}

class Field {
  #name;
  #mediator;
  #value = "";
  #enabled = true;
  constructor(name, mediator) {
    this.#name = name;
    this.#mediator = mediator;
  }
  name() {
    return this.#name;
  }
  value() {
    return this.#value;
  }
  enabled() {
    return this.#enabled;
  }
  setValue(value) {
    if (!this.#enabled) return false;
    this.#keep(value);
    return true;
  }
  setEnabled(on) {
    this.#enabled = on;
    if (!on) this.#keep("");
  }
  #keep(next) {
    if (next === this.#value) return;
    this.#value = next;
    this.#mediator.changed(this.#name);
  }
}

class Form extends Mediator {
  #fields = new Map();
  #rules = [];
  addField(name) {
    if (this.#fields.has(name)) return false;
    this.#fields.set(name, new Field(name, this));
    return true;
  }
  field(name) {
    return this.#fields.get(name);
  }
  addRule(target, source, rule) {
    const order = [...this.#fields.keys()];
    const from = order.indexOf(source);
    if (from < 0 || from >= order.indexOf(target)) return false;
    this.#rules.push({ target, source, rule });
    this.#refresh(target);
    return true;
  }
  changed(name) {
    for (const { target, source } of this.#rules) if (source === name) this.#refresh(target);
  }
  #refresh(name) {
    const mine = this.#rules.filter((r) => r.target === name);
    this.field(name).setEnabled(mine.every((r) => r.rule.allows(this.field(r.source).value())));
  }
}

// ---- The program around your classes. ----
class Is extends Rule {
  constructor(word) {
    super();
    this.word = word;
  }
  allows(value) {
    return value === this.word;
  }
}

class IsNot extends Is {
  allows(value) {
    return value !== this.word;
  }
}

const out = [];
const state = (f) => (f.value() || "-") + (f.enabled() ? " on" : " off");

class Notebook extends Mediator {
  changed(name) {
    out.push("told " + state(this.probe));
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const forms = [new Form(), new Form()];
const names = [new Set(), new Set()];
const book = new Notebook();
const probe = (book.probe = new Field("probe", book));
let k = 0;
for (const row of rows.slice(1)) {
  const [c, a, b, w] = row.trim().split(" ");
  const form = forms[k];
  let ok;
  if (c === "form") k = Number(a) - 1;
  else if (c === "show") {
    const all = [...names[k]].map((n) => {
      const f = form.field(n);
      return n + "=" + (f.enabled() ? f.value() || "-" : "off");
    });
    out.push(all.join(" ") || "-");
  } else if (c === "probe_on" || c === "probe_off") {
    probe.setEnabled(c === "probe_on");
    out.push(state(probe));
  } else {
    if (c === "field") {
      ok = form.addField(a);
      names[k].add(a);
    } else if (c === "set") ok = form.field(a).setValue(b);
    else if (c === "clear") ok = form.field(a).setValue("");
    else if (c === "probe_set") ok = probe.setValue(a);
    else if (c === "probe_clear") ok = probe.setValue("");
    else ok = form.addRule(a, b, c === "is" ? new Is(w) : new IsNot(c === "not" ? w : ""));
    out.push(ok ? "yes" : "no");
  }
}
console.log(out.join("\n"));
