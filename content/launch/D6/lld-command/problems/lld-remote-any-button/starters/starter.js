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
  constructor(lamp) {
    super(); // TODO
  }

  run() {}
}

class TurnOff extends Command {
  constructor(lamp) {
    super();
  }

  run() {}
}

class Remote {
  constructor(size) {}
  program(button, command) {
    return false;
  }

  press(button) {
    return false;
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
