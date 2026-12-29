class Track {
  seconds() {
    throw new Error("write seconds in your class");
  }
  noteAt(second) {
    throw new Error("write noteAt in your class");
  }
}

class PlainTrack extends Track {
  #notes;
  constructor(notes) {
    super();
    this.#notes = [...notes];
  }
  seconds() {
    return this.#notes.length;
  }
  noteAt(second) {
    return this.#notes[second];
  }
}

class RunTrack extends Track {
  #packed;
  constructor(packed) {
    super();
    this.#packed = [...packed];
  }
  seconds() {
    return this.#packed.reduce((sum, x, i) => (i % 2 ? sum + x : sum), 0);
  }
  noteAt(second) {
    let i = 0;
    for (; second >= this.#packed[i + 1]; i += 2) second -= this.#packed[i + 1];
    return this.#packed[i];
  }
}

class StepTrack extends Track {
  #first;
  #steps;
  constructor(first, steps) {
    super();
    this.#first = first;
    this.#steps = [...steps];
  }
  seconds() {
    return 1 + this.#steps.length;
  }
  noteAt(second) {
    return this.#steps.slice(0, second).reduce((note, step) => note + step, this.#first);
  }
}

class Player {
  #track = null;
  #place = 0;
  load(track) {
    this.#track = track;
    this.#place = 0;
  }
  play(count) {
    const notes = [];
    for (let k = Math.min(count, this.left()); k > 0; k--) notes.push(this.#track.noteAt(this.#place++));
    return notes;
  }
  left() {
    return this.#track ? this.#track.seconds() - this.#place : 0;
  }
  rewind() {
    this.#place = 0;
  }
}

// ---- The program around your classes. ----
class LoopTrack extends Track {
  constructor(track, times) {
    super();
    this.track = track;
    this.times = times;
  }
  seconds() {
    return this.track.seconds() * this.times;
  }
  noteAt(second) {
    return this.track.noteAt(second % this.track.seconds());
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const shelf = new Map();
const players = { 1: new Player(), 2: new Player() };
for (const row of rows.slice(1)) {
  const [name, who, ...a] = row.trim().split(" ");
  const numbers = a.map(Number);
  if (name === "plain") shelf.set(who, new PlainTrack(numbers));
  else if (name === "runs") shelf.set(who, new RunTrack(numbers));
  else if (name === "steps") shelf.set(who, new StepTrack(numbers[0], numbers.slice(1)));
  else if (name === "loop") shelf.set(who, new LoopTrack(shelf.get(a[0]), numbers[1]));
  else if (name === "load") players[who].load(shelf.get(a[0]));
  else if (name === "rewind") players[who].rewind();
  else if (name === "left") out.push(players[who].left());
  else out.push(players[who].play(numbers[0]).join(" ") || "-");
}
console.log(out.join("\n"));
