class Board {
  #levels = new Map();
  get(lamp) {
    return this.#levels.get(lamp) ?? 0;
  }
  set(lamp, level) {
    this.#levels.set(lamp, level);
  }
}

class Command {
  run() {
    throw new Error("write run in your class");
  }
  undo() {
    throw new Error("write undo in your class");
  }
}

class SetLevel extends Command {
  #board;
  #lamp;
  #level;
  #old = [];
  constructor(board, lamp, level) {
    super();
    this.#board = board;
    this.#lamp = lamp;
    this.#level = level;
  }
  run() {
    this.#old.push(this.#board.get(this.#lamp));
    this.#board.set(this.#lamp, this.#level);
  }
  undo() {
    if (this.#old.length) this.#board.set(this.#lamp, this.#old.pop());
  }
}

class Macro extends Command {
  #commands = [];
  #runs = [];
  add(command) {
    this.#commands.push(command);
  }
  run() {
    const ran = [...this.#commands];
    for (const command of ran) command.run();
    this.#runs.push(ran);
  }
  undo() {
    if (!this.#runs.length) return;
    for (const command of this.#runs.pop().reverse()) command.undo();
  }
}

// ---- The program around your classes. ----
let diary = [];

class Say extends Command {
  constructor(word) {
    super();
    this.word = word;
  }
  run() {
    diary.push(this.word);
  }
  undo() {
    diary.push("un-" + this.word);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const board = new Board();
const macros = {};
for (let i = 1; i <= 5; i++) macros["m" + i] = new Macro();
for (const row of rows.slice(1)) {
  const [name, m, word, level] = row.trim().split(" ");
  if (name === "set") macros[m].add(new SetLevel(board, word, Number(level)));
  else if (name === "say") macros[m].add(new Say(word));
  else if (name === "put") macros[m].add(macros[word]);
  else if (name === "run") macros[m].run();
  else if (name === "undo") macros[m].undo();
  else if (name === "show") out.push(["red", "blue", "gold", "green"].map((lamp) => board.get(lamp)).join(" "));
  else {
    out.push(diary.join(" ") || "-");
    diary = [];
  }
}
console.log(out.join("\n"));
