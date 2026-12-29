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

class Cell {
  value = 0;
  inputs = [];
  users = [];
  watchers = [];
  #formula = null;
  constructor(name) {
    this.name = name;
  }
  follow(formula, inputs) {
    for (const cell of this.inputs) cell.users = cell.users.filter((user) => user !== this);
    this.#formula = formula;
    this.inputs = inputs;
    for (const cell of inputs) cell.users.push(this);
  }
  compute() {
    return this.#formula.compute(this.inputs.map((cell) => cell.value));
  }
}

class Sheet {
  #cells = new Map();
  value(cell) {
    return this.#cell(cell).value;
  }
  watch(cell, watcher) {
    this.#cell(cell).watchers.push(watcher);
  }
  setNumber(cell, number) {
    const start = this.#cell(cell);
    start.follow(null, []);
    this.#settle(start, number, this.#reachedFrom(start));
  }
  setFormula(cell, formula) {
    const start = this.#cell(cell);
    const inputs = formula.inputs().map((name) => this.#cell(name));
    const reached = this.#reachedFrom(start);
    if (inputs.some((input) => reached.includes(input))) return false;
    start.follow(formula, inputs);
    this.#settle(start, start.compute(), reached);
    return true;
  }
  #cell(name) {
    if (!this.#cells.has(name)) this.#cells.set(name, new Cell(name));
    return this.#cells.get(name);
  }
  // The start and every cell that depends on it, inputs before users.
  #reachedFrom(start) {
    const seen = new Set();
    const order = [];
    const visit = (cell) => {
      if (seen.has(cell)) return;
      seen.add(cell);
      cell.users.forEach(visit);
      order.push(cell);
    };
    visit(start);
    return order.reverse();
  }
  #settle(start, startValue, reached) {
    const changed = new Map();
    for (const cell of reached) {
      if (cell !== start && !cell.inputs.some((input) => changed.has(input.name))) continue;
      const now = cell === start ? startValue : cell.compute();
      if (now === cell.value) continue;
      cell.value = now;
      changed.set(cell.name, cell);
    }
    for (const name of [...changed.keys()].sort()) {
      const cell = changed.get(name);
      for (const watcher of cell.watchers) watcher.changed(name, cell.value);
    }
  }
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
