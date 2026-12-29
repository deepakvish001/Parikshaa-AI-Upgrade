class Log {
  write(text) {
    throw new Error("write the method write in your class");
  }
}

class Tagged extends Log {
  #next;
  #tag;
  constructor(next, tag) {
    super();
    this.#next = next;
    this.#tag = tag;
  }
  write(text) {
    this.#next.write(`${this.#tag}:${text}`);
  }
}

class Numbered extends Log {
  #next;
  #count = 0;
  constructor(next) {
    super();
    this.#next = next;
  }
  write(text) {
    this.#count++;
    this.#next.write(`${this.#count}.${text}`);
  }
}

class Short extends Log {
  #next;
  #limit;
  constructor(next, limit) {
    super();
    this.#next = next;
    this.#limit = limit;
  }
  write(text) {
    this.#next.write(text.slice(0, this.#limit));
  }
}

class Skipping extends Log {
  #next;
  #word;
  constructor(next, word) {
    super();
    this.#next = next;
    this.#word = word;
  }
  write(text) {
    if (!text.includes(this.#word)) this.#next.write(text);
  }
}

class LogPlan {
  #steps = [];
  add(step) {
    this.#steps.push(step);
  }
  build(screen) {
    return this.#steps.reduceRight((log, step) => step(log), screen);
  }
}

// ---- The program around your classes. ----
class Screen extends Log {
  texts = [];
  write(text) {
    this.texts.push(text);
  }
}

class Twice extends Log {
  constructor(next) {
    super();
    this.next = next;
  }
  write(text) {
    this.next.write(text);
    this.next.write(text);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const logs = new Map();
const screens = new Map();
let plan = new LogPlan();
for (const row of rows.slice(1)) {
  const [name, x, text] = row.trim().split(" ");
  if (name === "tag") plan.add((next) => new Tagged(next, x));
  else if (name === "number") plan.add((next) => new Numbered(next));
  else if (name === "short") plan.add((next) => new Short(next, Number(x)));
  else if (name === "skip") plan.add((next) => new Skipping(next, x));
  else if (name === "twice") plan.add((next) => new Twice(next));
  else if (name === "clear") plan = new LogPlan();
  else if (name === "build") {
    screens.set(x, new Screen());
    logs.set(x, plan.build(screens.get(x)));
  } else {
    const { texts } = screens.get(x);
    texts.length = 0;
    logs.get(x).write(text);
    out.push(texts.join(" | ") || "-");
  }
}
console.log(out.join("\n"));
