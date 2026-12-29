class Formula {
  inputs() {
    throw new Error("write inputs in your class");
  }

  compute(values) {
    throw new Error("write compute in your class");
  }
}

class CellWatcher {
  changed(cell, value) {
    throw new Error("write changed in your class");
  }
}

class Sheet {
  value(cell) {
    return 0; // TODO
  }

  setNumber(cell, number) {}
  setFormula(cell, formula) {
    return false;
  }

  watch(cell, watcher) {}
}

// ---- The program around your classes. ----
class Recipe extends Formula {
  constructor(cell, kind, names, made) {
    super();
    Object.assign(this, { cell, kind, names, made });
  }

  inputs() {
    return [...this.names];
  }

  compute(values) {
    this.made.push(this.cell);
    if (this.kind === "max") return Math.max(...values);
    if (this.kind === "min") return Math.min(...values);
    return values.reduce((a, b) => a + b, 0);
  }
}

class Eye extends CellWatcher {
  constructor(sheet, other, notes) {
    super();
    Object.assign(this, { sheet, other, notes });
  }

  changed(cell, value) {
    this.notes.push(`${cell}=${value}/${this.other}=${this.sheet.value(this.other)}`);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const sheet = new Sheet();
const made = [];
const notes = [];
for (const row of rows.slice(1)) {
  const [command, cell, ...a] = row.trim().split(" ");
  if (command === "value") out.push(sheet.value(cell));
  else if (command === "watch") sheet.watch(cell, new Eye(sheet, a[0], notes));
  else {
    made.length = 0;
    notes.length = 0;
    let fine = true;
    if (command === "set") sheet.setNumber(cell, Number(a[0]));
    else fine = sheet.setFormula(cell, new Recipe(cell, a[0], a.slice(2), made));
    const text = `${made.sort().join(" ") || "-"} | ${notes.join(" ") || "-"}`;
    out.push(fine ? text : "loop " + text);
  }
}

console.log(out.join("\n"));
