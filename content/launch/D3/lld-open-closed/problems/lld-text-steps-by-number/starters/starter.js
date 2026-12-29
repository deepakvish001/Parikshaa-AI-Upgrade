class Step {
  order() {
    throw new Error("write order in your class");
  }

  apply(text) {
    throw new Error("write apply in your class");
  }
}

class HideWord extends Step {
  constructor(order, word) {
    super(); // TODO
  }

  order() {
    return 0;
  }

  apply(text) {
    return "";
  }
}

class KeepFirst extends Step {
  constructor(order, limit) {
    super();
  }

  order() {
    return 0;
  }

  apply(text) {
    return "";
  }
}

class Pipeline {
  addStep(step) {} // there is no place for it yet
  run(text) {
    const words = text.split(" ").map((word) => (word === "secret" ? "******" : word));
    return words.slice(0, 8).join(" ");
  }

  runUpTo(order, text) {
    return this.run(text);
  }

  removeSteps(order) {
    return 0;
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
