const Colour = Object.freeze({ RED: "RED", GREEN: "GREEN", YELLOW: "YELLOW" });

class Signal {
  static #order = Object.values(Colour);
  #hold;
  #colour = Colour.RED;
  #left;
  constructor(red, green, yellow) {
    this.#hold = { [Colour.RED]: red, [Colour.GREEN]: green, [Colour.YELLOW]: yellow };
    this.#left = red;
  }
  colour() {
    return this.#colour;
  }
  left() {
    return this.#left;
  }
  tick() {
    this.#left--;
    if (this.#left === 0) {
      const at = Signal.#order.indexOf(this.#colour);
      this.jump(Signal.#order[(at + 1) % Signal.#order.length]);
    }
  }
  jump(colour) {
    this.#colour = colour;
    this.#left = this.#hold[colour];
  }
}

// ---- The program around your class. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const signals = new Map();
for (const row of rows.slice(1)) {
  const [command, name, ...rest] = row.trim().split(" ");
  const signal = signals.get(name);
  if (command === "new") signals.set(name, new Signal(...rest.map(Number)));
  else if (command === "tick") for (let i = Number(rest[0]); i > 0; i--) signal.tick();
  else if (command === "jump") signal.jump(Colour[rest[0]]);
  else out.push(signal.colour() + " " + signal.left());
}
console.log(out.join("\n"));
