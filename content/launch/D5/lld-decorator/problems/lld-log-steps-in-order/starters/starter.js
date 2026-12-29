class Log {
  write(text) {
    throw new Error("write the method write in your class");
  }
}

class Tagged extends Log {
  constructor(next, tag) {
    super(); // TODO
  }

  write(text) {}
}

class Numbered extends Log {
  constructor(next) {
    super();
  }

  write(text) {}
}

class Short extends Log {
  constructor(next, limit) {
    super();
  }

  write(text) {}
}

class Skipping extends Log {
  constructor(next, word) {
    super();
  }

  write(text) {}
}

class LogPlan {
  add(step) {}
  build(screen) {
    return screen;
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
