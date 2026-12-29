class Page {
  lines = [];
  add(line) {
    this.lines.push(line);
  }
}

class LogHandler {
  setNext(next) {
    return next; // TODO
  }

  log(level, area, text) {
    return 0;
  }

  accepts(level, area) {
    return false;
  }

  write(area, text) {}
  stops() {
    return false;
  }
}

class AreaLogger extends LogHandler {
  constructor(area, level, page, last) {
    super();
  }

  setLevel(level) {}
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
