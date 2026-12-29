class Step {
  order() {
    throw new Error("write order in your class");
  }
  apply(text) {
    throw new Error("write apply in your class");
  }
}

class HideWord extends Step {
  #order;
  #word;
  constructor(order, word) {
    super();
    this.#order = order;
    this.#word = word;
  }
  order() {
    return this.#order;
  }
  apply(text) {
    const hidden = "*".repeat(this.#word.length);
    return text.split(" ").map((word) => (word === this.#word ? hidden : word)).join(" ");
  }
}

class KeepFirst extends Step {
  #order;
  #limit;
  constructor(order, limit) {
    super();
    this.#order = order;
    this.#limit = limit;
  }
  order() {
    return this.#order;
  }
  apply(text) {
    return text.split(" ").slice(0, this.#limit).join(" ");
  }
}

class Pipeline {
  #steps = []; // sorted by number, equal ones in the order of adding
  addStep(step) {
    this.#steps.push(step);
    this.#steps.sort((a, b) => a.order() - b.order());
  }
  run(text) {
    return this.runUpTo(Infinity, text);
  }
  runUpTo(order, text) {
    return this.#steps.filter((step) => step.order() <= order).reduce((now, step) => step.apply(now), text);
  }
  removeSteps(order) {
    const before = this.#steps.length;
    this.#steps = this.#steps.filter((step) => step.order() !== order);
    return before - this.#steps.length;
  }
}

// ---- The program around your classes. ----
class FlipWords extends Step {
  constructor(order) {
    super();
    this.number = order;
  }
  order() {
    return this.number;
  }
  apply(text) {
    return text.split(" ").reverse().join(" ");
  }
}

class CountWords extends FlipWords {
  apply(text) {
    return `${text} ${text.split(" ").length}`;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let pipeline = new Pipeline();
for (const row of rows.slice(1)) {
  const [command, ...a] = row.trim().split(" ");
  const order = Number(a[0]);
  if (command === "new") pipeline = new Pipeline();
  else if (command === "hide") pipeline.addStep(new HideWord(order, a[1]));
  else if (command === "keep") pipeline.addStep(new KeepFirst(order, Number(a[1])));
  else if (command === "flip") pipeline.addStep(new FlipWords(order));
  else if (command === "count") pipeline.addStep(new CountWords(order));
  else if (command === "remove") out.push(pipeline.removeSteps(order));
  else if (command === "run") out.push(pipeline.run(a.slice(1).join(" ")));
  else out.push(pipeline.runUpTo(order, a.slice(2).join(" ")));
}
console.log(out.join("\n"));
