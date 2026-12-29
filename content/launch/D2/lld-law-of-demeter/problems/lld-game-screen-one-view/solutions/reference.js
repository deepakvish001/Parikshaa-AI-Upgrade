class GameView {
  #missing(name) {
    throw new Error("write " + name + " in your class");
  }
  place() {
    this.#missing("place");
  }
  health() {
    this.#missing("health");
  }
  foes() {
    this.#missing("foes");
  }
  exits() {
    this.#missing("exits");
  }
  items() {
    this.#missing("items");
  }
  carried(item) {
    this.#missing("carried");
  }
  freePockets() {
    this.#missing("freePockets");
  }
}

class Bag {
  #pockets;
  #size;
  #counts = new Map();
  constructor(pockets, size) {
    this.#pockets = pockets;
    this.#size = size;
  }
  count(item) {
    return this.#counts.get(item) ?? 0;
  }
  kinds() {
    return [...this.#counts.keys()].sort();
  }
  #pocketsFor(count) {
    return Math.ceil(count / this.#size);
  }
  free() {
    let left = this.#pockets;
    for (const count of this.#counts.values()) left -= this.#pocketsFor(count);
    return left;
  }
  add(item, count) {
    const have = this.count(item);
    const fit = Math.min(count, (this.free() + this.#pocketsFor(have)) * this.#size - have);
    if (fit > 0) this.#counts.set(item, have + fit);
    return fit;
  }
  removeOne(item) {
    const have = this.count(item);
    if (have === 0) return false;
    if (have === 1) this.#counts.delete(item);
    else this.#counts.set(item, have - 1);
    return true;
  }
}

class Room {
  constructor(name) {
    this.name = name;
    this.doors = new Set();
    this.foes = [];
  }
}

class Game extends GameView {
  #rooms = new Map();
  #here;
  #health = 20;
  #bag;
  constructor(start, pockets, size) {
    super();
    this.#here = new Room(start);
    this.#rooms.set(start, this.#here);
    this.#bag = new Bag(pockets, size);
  }
  addRoom(name) {
    if (this.#rooms.has(name)) return false;
    this.#rooms.set(name, new Room(name));
    return true;
  }
  link(a, b) {
    const from = this.#rooms.get(a);
    const to = this.#rooms.get(b);
    if (!from || !to || a === b || from.doors.has(b)) return false;
    from.doors.add(b);
    to.doors.add(a);
    return true;
  }
  addFoe(room, power) {
    if (!this.#rooms.has(room)) return false;
    this.#rooms.get(room).foes.push(power);
    return true;
  }
  walk(room) {
    if (this.#health === 0 || !this.#here.doors.has(room)) return false;
    this.#here = this.#rooms.get(room);
    return true;
  }
  pick(item, count) {
    return this.#health > 0 ? this.#bag.add(item, count) : 0;
  }
  drop(item) {
    return this.#bag.removeOne(item);
  }
  fight() {
    if (this.#health === 0 || this.#here.foes.length === 0) return false;
    const power = this.#here.foes.shift();
    if (!this.#bag.removeOne("shield")) this.#health = Math.max(0, this.#health - power);
    return true;
  }
  place() {
    return this.#here.name;
  }
  health() {
    return this.#health;
  }
  foes() {
    return this.#here.foes.length;
  }
  exits() {
    return [...this.#here.doors].sort();
  }
  items() {
    return this.#bag.kinds();
  }
  carried(item) {
    return this.#bag.count(item);
  }
  freePockets() {
    return this.#bag.free();
  }
}

class Screen {
  #view;
  constructor(view) {
    this.#view = view;
  }
  top() {
    return `${this.#view.place()} ${this.#view.health()} hp ${this.#view.foes()} foes`;
  }
  bag() {
    const parts = this.#view.items().map((item) => `${item} ${this.#view.carried(item)}`);
    return [...parts, `free ${this.#view.freePockets()}`].join(", ");
  }
  doors() {
    return this.#view.exits().join(" ") || "-";
  }
  advice() {
    if (this.#view.health() === 0) return "over";
    if (this.#view.foes() === 0) return "safe";
    if (this.#view.carried("shield") > 0) return "fight";
    return this.#view.exits().length ? "leave" : "trapped";
  }
}

// ---- The program around your classes. ----
class Recording extends GameView {
  constructor(row) {
    super();
    this.row = row;
  }
  place() {
    return this.row[0];
  }
  health() {
    return Number(this.row[1]);
  }
  foes() {
    return Number(this.row[2]);
  }
  freePockets() {
    return Number(this.row[3]);
  }
  exits() {
    return [this.row[4]];
  }
  items() {
    return [this.row[5]];
  }
  carried(item) {
    return item === this.row[5] ? Number(this.row[6]) : 0;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const games = [];
let game, screen;
const show = (s) => out.push(s.top(), s.bag(), s.doors(), s.advice());
const calls = {
  room: (a) => game.addRoom(a),
  link: (a, b) => game.link(a, b),
  foe: (a, b) => game.addFoe(a, Number(b)),
  walk: (a) => game.walk(a),
  drop: (a) => game.drop(a),
  fight: () => game.fight(),
};
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "game") {
    game = new Game(a[0], Number(a[1]), Number(a[2]));
    screen = new Screen(game);
    games.push([game, screen]);
  } else if (name === "turn") [game, screen] = games[Number(a[0]) - 1];
  else if (name === "show") show(screen);
  else if (name === "demo") show(new Screen(new Recording(a)));
  else if (name === "spoil") {
    game.exits().length = 0;
    game.items().length = 0;
  } else if (name === "pick") out.push(game.pick(a[0], Number(a[1])));
  else out.push(calls[name](...a) ? "yes" : "no");
}
console.log(out.join("\n"));
