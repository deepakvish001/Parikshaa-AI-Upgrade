const Colour = Object.freeze({ RED: "RED", GREEN: "GREEN", YELLOW: "YELLOW" });

class Signal {
  constructor(red, green, yellow) {} // TODO
  colour() {
    return Colour.RED;
  }

  left() {
    return 0;
  }

  tick() {}
  jump(colour) {}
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
