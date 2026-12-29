class Page {
  lines = [];
  add(line) {
    this.lines.push(line);
  }
}

class LogHandler {
  #next = null;
  setNext(next) {
    this.#next = next;
    return next;
  }
  log(level, area, text) {
    const taken = this.accepts(level, area);
    if (taken) this.write(area, text);
    const own = taken ? 1 : 0;
    if (this.#next === null || (taken && this.stops())) return own;
    return own + this.#next.log(level, area, text);
  }
  accepts(level, area) {
    throw new Error("a subclass says what it accepts");
  }
  write(area, text) {
    throw new Error("a subclass says how it writes");
  }
  stops() {
    return false;
  }
}

class AreaLogger extends LogHandler {
  #area;
  #level;
  #page;
  #last;
  constructor(area, level, page, last) {
    super();
    this.#area = area;
    this.#level = level;
    this.#page = page;
    this.#last = last;
  }
  setLevel(level) {
    this.#level = level;
  }
  accepts(level, area) {
    const fits = this.#area === "all" || area === this.#area || area.startsWith(this.#area + "-");
    return fits && level >= this.#level;
  }
  write(area, text) {
    this.#page.add(`${area}: ${text}`);
  }
  stops() {
    return this.#last;
  }
}

// ---- The program around your classes. ----
class EveryNth extends LogHandler {
  constructor(n, page) {
    super();
    this.n = n;
    this.page = page;
    this.seen = 0;
  }
  accepts(level, area) {
    this.seen++;
    return this.seen % this.n === 0;
  }
  write(area, text) {
    this.page.add(`no ${this.seen} ${area}`);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const handlers = new Map();
const pages = new Map();
const pageOf = (name) => {
  if (!pages.has(name)) pages.set(name, new Page());
  return pages.get(name);
};
for (const row of rows.slice(1)) {
  const [word, name, ...a] = row.trim().split(" ");
  if (word === "area") handlers.set(name, new AreaLogger(a[0], Number(a[1]), pageOf(a[2]), a[3] === "stop"));
  else if (word === "every") handlers.set(name, new EveryNth(Number(a[0]), pageOf(a[1])));
  else if (word === "chain") {
    let at = handlers.get(name);
    for (const other of a) at = at.setNext(handlers.get(other));
  } else if (word === "level") handlers.get(name).setLevel(Number(a[0]));
  else if (word === "log") out.push(handlers.get(name).log(Number(a[0]), a[1], a.slice(2).join(" ")));
  else {
    const page = pageOf(name);
    out.push(page.lines.join(" | ") || "-");
    page.lines = [];
  }
}
console.log(out.join("\n"));
