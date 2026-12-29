class Effect {
  begin() {
    throw new Error("write begin in your class");
  }

  end() {
    throw new Error("write end in your class");
  }

  levelAt(second) {
    throw new Error("write levelAt in your class");
  }

  raise(by) {
    throw new Error("write raise in your class");
  }

  piece(from, to) {
    throw new Error("write piece in your class");
  }
}

class Steady extends Effect {
  constructor(begin, end, level) {
    super(); // TODO
  }

  begin() {
    return 0;
  }

  end() {
    return 0;
  }

  levelAt(second) {
    return 0;
  }

  raise(by) {}
  piece(from, to) {
    return null;
  }
}

class Fade extends Effect {
  constructor(begin, end, level, step) {
    super();
  }

  begin() {
    return 0;
  }

  end() {
    return 0;
  }

  levelAt(second) {
    return 0;
  }

  raise(by) {}
  piece(from, to) {
    return null;
  }
}

class Timeline {
  addClip(name, length) {
    return false;
  }

  addEffect(clip, effect) {
    return false;
  }

  split(name, at, second) {
    return false;
  }

  boost(name, by) {
    return false;
  }

  remove(name) {
    return false;
  }

  levelAt(second) {
    return 0;
  }

  clips() {
    return [];
  }

  effects(name) {
    return [];
  }
}

// ---- The program around your classes. ----
class Blink extends Effect {
  #begin;
  #end;
  #level;
  #origin;
  constructor(begin, end, level, origin) {
    super();
    this.#begin = begin;
    this.#end = end;
    this.#level = level;
    this.#origin = origin;
  }

  begin() {
    return this.#begin;
  }

  end() {
    return this.#end;
  }

  levelAt(second) {
    return second >= this.#begin && second < this.#end && (second - this.#origin) % 2 === 0 ? this.#level : 0;
  }

  raise(by) {
    this.#level += by;
  }

  piece(from, to) {
    const b = Math.max(this.#begin, from);
    const e = Math.min(this.#end, to);
    return b < e ? new Blink(b - from, e - from, this.#level, this.#origin - from) : null;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const films = new Map([["main", new Timeline()]]);
const made = new Map();
let film = films.get("main");
const yes = (done) => out.push(done ? "yes" : "no");
for (const row of rows.slice(1)) {
  const [name, ...w] = row.trim().split(" ");
  const a = w.map(Number);
  if (name === "open") {
    if (!films.has(w[0])) films.set(w[0], new Timeline());
    film = films.get(w[0]);
  } else if (name === "steady") made.set(w[0], new Steady(a[1], a[2], a[3]));
  else if (name === "fade") made.set(w[0], new Fade(a[1], a[2], a[3], a[4]));
  else if (name === "blink") made.set(w[0], new Blink(a[1], a[2], a[3], a[1]));
  else if (name === "raise") made.get(w[0]).raise(a[1]);
  else if (name === "level") out.push(film.levelAt(a[0]));
  else if (name === "clips") out.push(film.clips().join(" ") || "-");
  else if (name === "effects") out.push(film.effects(w[0]).join(" ") || "-");
  else if (name === "clip") yes(film.addClip(w[0], a[1]));
  else if (name === "put") yes(film.addEffect(w[0], made.get(w[1])));
  else if (name === "split") yes(film.split(w[0], a[1], w[2]));
  else if (name === "boost") yes(film.boost(w[0], a[1]));
  else yes(film.remove(w[0]));
}

console.log(out.join("\n"));
