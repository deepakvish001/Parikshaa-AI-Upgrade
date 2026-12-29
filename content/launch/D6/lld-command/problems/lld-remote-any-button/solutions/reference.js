class Lamp {
  on() {
    throw new Error("write on in your class");
  }
  off() {
    throw new Error("write off in your class");
  }
}

class Command {
  run() {
    throw new Error("write run in your class");
  }
}

class TurnOn extends Command {
  #lamp;
  constructor(lamp) {
    super();
    this.#lamp = lamp;
  }
  run() {
    this.#lamp.on();
  }
}

class TurnOff extends Command {
  #lamp;
  constructor(lamp) {
    super();
    this.#lamp = lamp;
  }
  run() {
    this.#lamp.off();
  }
}

class Remote {
  #size;
  #buttons = new Map();
  constructor(size) {
    this.#size = size;
  }
  program(button, command) {
    if (button < 1 || button > this.#size) return false;
    this.#buttons.set(button, command);
    return true;
  }
  press(button) {
    const command = this.#buttons.get(button);
    if (!command) return false;
    command.run();
    return true;
  }
}

// ---- The program around your classes. ----
let diary = [];
let volume = 10;

class DiaryLamp extends Lamp {
  constructor(name) {
    super();
    this.name = name;
  }
  on() {
    diary.push(this.name + "-on");
  }
  off() {
    diary.push(this.name + "-off");
  }
}

class Louder extends Command {
  constructor(step) {
    super();
    this.step = step;
  }
  run() {
    volume += this.step;
    diary.push("volume-" + volume);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const remotes = { a: new Remote(5), b: new Remote(2) };
for (const row of rows.slice(1)) {
  const [name, which, button, word] = row.trim().split(" ");
  if (name === "diary") {
    out.push(diary.join(" ") || "-");
    diary = [];
    continue;
  }
  const remote = remotes[which];
  let ok;
  if (name === "on") ok = remote.program(Number(button), new TurnOn(new DiaryLamp(word)));
  else if (name === "off") ok = remote.program(Number(button), new TurnOff(new DiaryLamp(word)));
  else if (name === "louder") ok = remote.program(Number(button), new Louder(Number(word)));
  else ok = remote.press(Number(button));
  out.push(ok ? "ok" : "no");
}
console.log(out.join("\n"));
