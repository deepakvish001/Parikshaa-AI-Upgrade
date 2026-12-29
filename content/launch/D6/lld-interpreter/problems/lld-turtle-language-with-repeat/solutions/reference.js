class Turtle {
  forward(n) {
    throw new Error("write forward in your class");
  }
  left() {
    throw new Error("write left in your class");
  }
  right() {
    throw new Error("write right in your class");
  }
}

class Step {
  run(turtle) {
    throw new Error("write run in your class");
  }
}

class Forward extends Step {
  #n;
  constructor(n) {
    super();
    this.#n = n;
  }
  run(turtle) {
    turtle.forward(this.#n);
  }
}

class Left extends Step {
  run(turtle) {
    turtle.left();
  }
}

class Right extends Step {
  run(turtle) {
    turtle.right();
  }
}

class Sequence extends Step {
  #steps;
  constructor(steps) {
    super();
    this.#steps = steps;
  }
  run(turtle) {
    for (const step of this.#steps) step.run(turtle);
  }
}

class Repeat extends Step {
  #times;
  #body;
  constructor(times, body) {
    super();
    this.#times = times;
    this.#body = body;
  }
  run(turtle) {
    for (let i = 0; i < this.#times; i++) this.#body.run(turtle);
  }
}

class TurtleReader {
  read(text) {
    return this.#steps(text.split(" ").values());
  }
  // Reads up to the closing bracket, or to the end.
  #steps(words) {
    const steps = [];
    const next = () => words.next().value;
    for (let word = next(); word !== undefined && word !== "}"; word = next()) {
      if (word === "forward") steps.push(new Forward(Number(next())));
      else if (word === "left") steps.push(new Left());
      else if (word === "right") steps.push(new Right());
      else {
        const times = Number(next());
        next(); // the opening bracket
        steps.push(new Repeat(times, this.#steps(words)));
      }
    }
    return new Sequence(steps);
  }
}

// ---- The program around your classes. ----
class Walker extends Turtle {
  x = 0;
  y = 0;
  way = 0;
  forward(n) {
    this.x += [0, 1, 0, -1][this.way] * n;
    this.y += [1, 0, -1, 0][this.way] * n;
  }
  left() {
    this.way = (this.way + 3) % 4;
  }
  right() {
    this.way = (this.way + 1) % 4;
  }
}

class Scribe extends Turtle {
  calls = [];
  forward(n) {
    this.calls.push(`f${n}`);
  }
  left() {
    this.calls.push("l");
  }
  right() {
    this.calls.push("r");
  }
}

class Hop extends Step {
  constructor(n) {
    super();
    this.n = n;
  }
  run(turtle) {
    turtle.forward(this.n);
    turtle.right();
    turtle.forward(this.n);
    turtle.left();
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const reader = new TurtleReader();
const steps = new Map();
let walker = new Walker();
for (const row of rows.slice(1)) {
  const [name, a, b, ...rest] = row.trim().split(" ");
  if (name === "read") steps.set(a, reader.read([b, ...rest].join(" ")));
  else if (name === "hop") steps.set(a, new Hop(Number(b)));
  else if (name === "wrap") steps.set(a, new Repeat(Number(b), steps.get(rest[0])));
  else if (name === "home") walker = new Walker();
  else if (name === "go") {
    steps.get(a).run(walker);
    out.push(`${walker.x} ${walker.y} ${"NESW"[walker.way]}`);
  } else {
    const scribe = new Scribe();
    steps.get(a).run(scribe);
    out.push(scribe.calls.join(" ") || "-");
  }
}
console.log(out.join("\n"));
