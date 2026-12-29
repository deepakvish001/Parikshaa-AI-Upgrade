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
  constructor(name, mediator) {} // TODO
  name() {
    return "";
  }

  value() {
    return "";
  }

  enabled() {
    return false;
  }

  setValue(value) {
    return false;
  }

  setEnabled(on) {}
}

class Form extends Mediator {
  addField(name) {
    return false;
  }

  field(name) {
    return new Field(name, this);
  }

  addRule(target, source, rule) {
    return false;
  }

  changed(name) {}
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
