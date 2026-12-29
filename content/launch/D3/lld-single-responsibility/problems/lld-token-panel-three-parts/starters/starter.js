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
  join(token, kind) {} // TODO
  next() {
    return 0;
  }
}

class LastCallsBoard extends Board {
  constructor(size) {
    super();
  }

  show(counter, token) {}
  text() {
    return "-";
  }
}

class CounterTally extends Tally {
  add(counter) {}
  count(counter) {
    return 0;
  }
}

// The old panel: it does the three jobs itself and does not use the parts yet.
class CounterPanel {
  #last = 0;
  #waiting = [];
  #calls = [];
  #served = new Map();
  constructor(line, board, tally) {}
  take(kind) {
    this.#last++;
    this.#waiting.push(this.#last);
    return this.#last;
  }

  call(counter) {
    if (this.#waiting.length === 0) return 0;
    const token = this.#waiting.shift();
    this.#calls = [[counter, token], ...this.#calls.filter(([c]) => c !== counter)].slice(0, 3);
    this.#served.set(counter, this.served(counter) + 1);
    return token;
  }

  board() {
    return this.#calls.map(([c, t]) => `${c}:${t}`).join(" ") || "-";
  }

  served(counter) {
    return this.#served.get(counter) ?? 0;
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
