class Line {
  join(token, kind) {
    throw new Error("write join in your class");
  }
  next() {
    throw new Error("write next in your class");
  }
}

class Board {
  show(counter, token) {
    throw new Error("write show in your class");
  }
  text() {
    throw new Error("write text in your class");
  }
}

class Tally {
  add(counter) {
    throw new Error("write add in your class");
  }
  count(counter) {
    throw new Error("write count in your class");
  }
}

class ArrivalLine extends Line {
  #waiting = [];
  join(token, kind) {
    this.#waiting.push(token);
  }
  next() {
    return this.#waiting.shift() ?? 0;
  }
}

class LastCallsBoard extends Board {
  #size;
  #calls = [];
  constructor(size) {
    super();
    this.#size = size;
  }
  show(counter, token) {
    const others = this.#calls.filter(([c]) => c !== counter);
    this.#calls = [[counter, token], ...others].slice(0, this.#size);
  }
  text() {
    return this.#calls.map(([c, t]) => `${c}:${t}`).join(" ") || "-";
  }
}

class CounterTally extends Tally {
  #counts = new Map();
  add(counter) {
    this.#counts.set(counter, this.count(counter) + 1);
  }
  count(counter) {
    return this.#counts.get(counter) ?? 0;
  }
}

class CounterPanel {
  #line;
  #board;
  #tally;
  #last = 0;
  constructor(line, board, tally) {
    this.#line = line;
    this.#board = board;
    this.#tally = tally;
  }
  take(kind) {
    this.#last++;
    this.#line.join(this.#last, kind);
    return this.#last;
  }
  call(counter) {
    const token = this.#line.next();
    if (token !== 0) {
      this.#board.show(counter, token);
      this.#tally.add(counter);
    }
    return token;
  }
  board() {
    return this.#board.text();
  }
  served(counter) {
    return this.#tally.count(counter);
  }
}

// ---- The program around your classes. ----
const out = [];

class SeniorLine extends Line {
  constructor() {
    super();
    this.seniors = [];
    this.others = [];
  }
  join(token, kind) {
    (kind === "senior" ? this.seniors : this.others).push(token);
  }
  next() {
    return this.seniors.shift() ?? this.others.shift() ?? 0;
  }
}

class LoudBoard extends Board {
  shown = 0;
  show(counter, token) {
    this.shown++;
    out.push(`loud ${counter} ${token}`);
  }
  text() {
    return `shown ${this.shown}`;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const panels = new Map();
for (const row of rows.slice(1)) {
  const [name, who, ...a] = row.trim().split(" ");
  const panel = panels.get(who);
  if (name === "panel") {
    const line = a[0] === "senior" ? new SeniorLine() : new ArrivalLine();
    const board = a[1] === "0" ? new LoudBoard() : new LastCallsBoard(Number(a[1]));
    panels.set(who, new CounterPanel(line, board, new CounterTally()));
  } else if (name === "take") out.push(panel.take(a[0]));
  else if (name === "call") {
    const token = panel.call(Number(a[0]));
    out.push(token);
  } else if (name === "board") out.push(panel.board());
  else out.push(panel.served(Number(a[0])));
}
console.log(out.join("\n"));
