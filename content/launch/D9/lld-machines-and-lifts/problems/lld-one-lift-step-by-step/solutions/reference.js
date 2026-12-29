class Panel {
  opened(lift, floor) {
    throw new Error("write opened in your class");
  }
}

class Lift {
  #top;
  #floor;
  #direction = "none";
  #open = new Map(); // floor -> the kinds of request open there
  #panels = [];

  constructor(top, start) {
    this.#top = top;
    this.#floor = start;
  }
  floor() {
    return this.#floor;
  }
  direction() {
    return this.#direction;
  }
  waiting() {
    return [...this.#open.keys()].sort((a, b) => a - b);
  }
  addPanel(panel) {
    this.#panels.push(panel);
  }
  press(floor) {
    return this.#add(floor, "inside");
  }
  call(floor, direction) {
    const last = direction === "up" ? this.#top : 0;
    return floor !== last && this.#add(floor, direction);
  }
  step() {
    if (this.#open.size === 0) {
      this.#direction = "none";
      return "idle";
    }
    const ahead = this.#somethingAhead();
    const here = this.#open.get(this.#floor) ?? new Set();
    const kinds = ahead ? ["inside", this.#direction] : ["inside", "up", "down"];
    const served = kinds.filter((kind) => here.delete(kind));
    if (served.length > 0) {
      if (here.size === 0) this.#open.delete(this.#floor);
      for (const panel of this.#panels) panel.opened(this, this.#floor);
      return "open";
    }
    if (!ahead) this.#turnToNearest();
    this.#floor += this.#direction === "up" ? 1 : -1;
    return this.#direction;
  }
  #add(floor, kind) {
    if (floor < 0 || floor > this.#top) return false;
    if (!this.#open.has(floor)) this.#open.set(floor, new Set());
    this.#open.get(floor).add(kind);
    return true;
  }
  #somethingAhead() {
    const floors = [...this.#open.keys()];
    if (this.#direction === "up") return floors.some((f) => f > this.#floor);
    return this.#direction === "down" && floors.some((f) => f < this.#floor);
  }
  #turnToNearest() {
    const far = (f) => Math.abs(f - this.#floor);
    const nearest = this.waiting().reduce((best, f) => (far(f) <= far(best) ? f : best));
    this.#direction = nearest > this.#floor ? "up" : "down";
  }
}

// ---- The program around your classes. ----
const out = [];

class Board extends Panel {
  constructor(name) {
    super();
    this.name = name;
  }
  opened(lift, floor) {
    out.push(`${this.name} ${floor}`);
  }
}

class Robot extends Panel {
  constructor(from, to) {
    super();
    this.from = from;
    this.to = to;
  }
  opened(lift, floor) {
    if (floor === this.from) lift.press(this.to);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const lifts = [];
let lift = null;
for (const row of rows.slice(1)) {
  const [name, x, y] = row.trim().split(" ");
  const a = Number(x);
  if (name === "new") {
    lift = new Lift(a, Number(y));
    lifts.push(lift);
  } else if (name === "use") lift = lifts[a - 1];
  else if (name === "press") out.push(lift.press(a) ? "yes" : "no");
  else if (name === "call") out.push(lift.call(a, y) ? "yes" : "no");
  else if (name === "board") lift.addPanel(new Board(x));
  else if (name === "robot") lift.addPanel(new Robot(a, Number(y)));
  else if (name === "step") {
    const word = lift.step();
    out.push(`${word} ${lift.floor()}`);
  } else if (name === "waiting") {
    const floors = lift.waiting();
    out.push(floors.join(" ") || "-");
    floors.length = 0;
  } else {
    for (let k = name === "go" ? a : 0; k > 0; k--) lift.step();
    out.push(`${lift.floor()} ${lift.direction()}`);
  }
}
console.log(out.join("\n"));
