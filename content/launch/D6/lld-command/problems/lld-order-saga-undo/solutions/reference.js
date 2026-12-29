class Step {
  name() {
    throw new Error("write name in your class");
  }
  act() {
    throw new Error("write act in your class");
  }
  undo() {
    throw new Error("write undo in your class");
  }
}

class Patient extends Step {
  #step;
  #tries;
  constructor(step, tries) {
    super();
    this.#step = step;
    this.#tries = tries;
  }
  name() {
    return this.#step.name();
  }
  act() {
    for (let i = 0; i < this.#tries; i++) if (this.#step.act()) return true;
    return false;
  }
  undo() {
    for (let i = 0; i < this.#tries; i++) if (this.#step.undo()) return true;
    return false;
  }
}

class Saga {
  #steps = [];
  #stuck = [];
  #state = "new";
  #failedAt = "";
  add(step) {
    if (this.#state !== "new") return false;
    this.#steps.push(step);
    return true;
  }
  run() {
    if (this.#state !== "new") return this.#state;
    const done = [];
    for (const step of this.#steps) {
      if (!step.act()) {
        this.#failedAt = step.name();
        this.#takeBack(done.reverse());
        return this.#state;
      }
      done.push(step);
    }
    this.#state = "done";
    return this.#state;
  }
  cancel() {
    if (this.#state !== "done") return false;
    this.#takeBack([...this.#steps].reverse());
    return true;
  }
  retry() {
    if (this.#state === "stuck") this.#takeBack(this.#stuck);
    return this.#stuck.length;
  }
  #takeBack(steps) {
    this.#stuck = steps.filter((step) => !step.undo());
    this.#state = this.#stuck.length ? "stuck" : "undone";
  }
  state() {
    return this.#state;
  }
  failedAt() {
    return this.#failedAt;
  }
  stuck() {
    return this.#stuck.map((step) => step.name());
  }
}

// ---- The program around your classes. ----
let diary = [];

class Errand extends Step {
  constructor(word, a, u) {
    super();
    this.word = word;
    this.a = a;
    this.u = u;
  }
  name() {
    return this.word;
  }
  act() {
    this.a--;
    diary.push((this.a >= 0 ? "!" : "+") + this.word);
    return this.a < 0;
  }
  undo() {
    this.u--;
    diary.push((this.u >= 0 ? "?" : "-") + this.word);
    return this.u < 0;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const orders = { o1: new Saga(), o2: new Saga(), o3: new Saga() };
for (const row of rows.slice(1)) {
  const [name, o, word, a, u, tries] = row.trim().split(" ");
  const saga = orders[o];
  if (name === "diary") {
    out.push(diary.join(" ") || "-");
    diary = [];
  } else if (name === "new") orders[o] = new Saga();
  else if (name === "step" || name === "patient") {
    let step = new Errand(word, Number(a), Number(u));
    if (name === "patient") step = new Patient(step, Number(tries));
    out.push(saga.add(step) ? "ok" : "late");
  } else if (name === "run") out.push(saga.run());
  else if (name === "cancel") out.push(saga.cancel() ? "yes" : "no");
  else if (name === "retry") out.push(saga.retry());
  else if (name === "state") out.push(saga.state());
  else if (name === "failed") out.push(saga.failedAt() || "-");
  else {
    const names = saga.stuck();
    out.push(names.join(" ") || "-");
    names.length = 0;
  }
}
console.log(out.join("\n"));
