class Track {
  seconds() {
    throw new Error("write seconds in your class");
  }

  noteAt(second) {
    throw new Error("write noteAt in your class");
  }
}

class PlainTrack extends Track {
  constructor(notes) {
    super(); // TODO
  }

  seconds() {
    return 0;
  }

  noteAt(second) {
    return 0;
  }
}

class RunTrack extends Track {
  constructor(packed) {
    super();
  }

  seconds() {
    return 0;
  }

  noteAt(second) {
    return 0;
  }
}

class StepTrack extends Track {
  constructor(first, steps) {
    super();
  }

  seconds() {
    return 0;
  }

  noteAt(second) {
    return 0;
  }
}

class Player {
  load(track) {}
  play(count) {
    return [];
  }

  left() {
    return 0;
  }

  rewind() {}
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
