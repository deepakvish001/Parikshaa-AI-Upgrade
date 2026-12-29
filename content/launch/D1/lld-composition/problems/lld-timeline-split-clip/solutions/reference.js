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

class Fade extends Effect {
  #begin;
  #end;
  #level;
  #step;
  constructor(begin, end, level, step) {
    super();
    this.#begin = begin;
    this.#end = end;
    this.#level = level;
    this.#step = step;
  }
  begin() {
    return this.#begin;
  }
  end() {
    return this.#end;
  }
  levelAt(second) {
    if (second < this.#begin || second >= this.#end) return 0;
    return this.#level + this.#step * (second - this.#begin);
  }
  raise(by) {
    this.#level += by;
  }
  piece(from, to) {
    const b = Math.max(this.#begin, from);
    const e = Math.min(this.#end, to);
    return b < e ? new Fade(b - from, e - from, this.levelAt(b), this.#step) : null;
  }
}

class Steady extends Fade {
  constructor(begin, end, level) {
    super(begin, end, level, 0);
  }
}

class Clip {
  constructor(name, length, effects) {
    this.name = name;
    this.length = length;
    this.effects = effects;
  }
  add(effect) {
    this.effects.push(effect.piece(0, this.length));
  }
  #pieces(from, to) {
    return this.effects.map((e) => e.piece(from, to)).filter((p) => p);
  }
  cut(at, second) {
    const rest = new Clip(second, this.length - at, this.#pieces(at, this.length));
    this.effects = this.#pieces(0, at);
    this.length = at;
    return rest;
  }
}

class Timeline {
  #clips = [];
  #find(name) {
    return this.#clips.find((c) => c.name === name);
  }
  addClip(name, length) {
    if (this.#find(name)) return false;
    this.#clips.push(new Clip(name, length, []));
    return true;
  }
  addEffect(clip, effect) {
    const c = this.#find(clip);
    if (!c || effect.end() > c.length) return false;
    c.add(effect);
    return true;
  }
  split(name, at, second) {
    const c = this.#find(name);
    if (!c || at <= 0 || at >= c.length || this.#find(second)) return false;
    this.#clips.splice(this.#clips.indexOf(c) + 1, 0, c.cut(at, second));
    return true;
  }
  boost(name, by) {
    const c = this.#find(name);
    if (!c) return false;
    for (const e of c.effects) e.raise(by);
    return true;
  }
  remove(name) {
    const c = this.#find(name);
    if (!c) return false;
    this.#clips.splice(this.#clips.indexOf(c), 1);
    return true;
  }
  levelAt(second) {
    for (const c of this.#clips) {
      if (second < c.length) return c.effects.reduce((sum, e) => sum + e.levelAt(second), 0);
      second -= c.length;
    }
    return 0;
  }
  clips() {
    let start = 0;
    return this.#clips.map((c) => `${c.name}:${start}-${(start += c.length)}`);
  }
  effects(name) {
    return (this.#find(name)?.effects ?? []).map((e) => `${e.begin()}-${e.end()}`);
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
