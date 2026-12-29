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

class Room {
  constructor(name) {
    this.name = name;
    this.doors = [];
    this.foes = [];
  }
}

class Player {
  constructor(room) {
    this.room = room;
    this.health = 20;
    this.bag = [];
  }
}

class Game extends GameView {
  constructor(start, pockets, size) {
    super();
    this.rooms = new Map([[start, new Room(start)]]);
    this.player = new Player(this.rooms.get(start));
  }

  addRoom(name) {
    if (this.rooms.has(name)) return false;
    this.rooms.set(name, new Room(name));
    return true;
  }

  link(a, b) {
    if (!this.rooms.has(a) || !this.rooms.has(b) || a === b) return false;
    if (this.rooms.get(a).doors.includes(b)) return false;
    this.rooms.get(a).doors.push(b);
    this.rooms.get(b).doors.push(a);
    return true;
  }

  addFoe(room, power) {
    if (!this.rooms.has(room)) return false;
    this.rooms.get(room).foes.push(power);
    return true;
  }

  walk(room) {
    if (this.player.health === 0 || !this.player.room.doors.includes(room)) return false;
    this.player.room = this.rooms.get(room);
    return true;
  }

  pick(item, count) {
    for (let i = 0; i < count; i++) this.player.bag.push(item);
    return count;
  }

  drop(item) {
    const at = this.player.bag.indexOf(item);
    if (at < 0) return false;
    this.player.bag.splice(at, 1);
    return true;
  }

  fight() {
    if (this.player.health === 0 || this.player.room.foes.length === 0) return false;
    const power = this.player.room.foes.shift();
    if (!this.drop("shield")) this.player.health = Math.max(0, this.player.health - power);
    return true;
  }

  // TODO
  place() {
    return "";
  }

  health() {
    return 0;
  }

  foes() {
    return 0;
  }

  exits() {
    return [];
  }

  items() {
    return [];
  }

  carried(item) {
    return 0;
  }

  freePockets() {
    return 0;
  }
}

class Screen {
  constructor(view) {
    this.game = view;
  }

  top() {
    if (!(this.game instanceof Game)) return "?";
    const player = this.game.player;
    return `${player.room.name} ${player.health} hp ${player.room.foes.length} foes`;
  }

  bag() {
    if (!(this.game instanceof Game)) return "?";
    const pieces = this.game.player.bag;
    const kinds = [...new Set(pieces)].sort();
    return [...kinds.map((k) => `${k} ${pieces.filter((p) => p === k).length}`), "free 0"].join(", ");
  }

  doors() {
    if (!(this.game instanceof Game)) return "?";
    return [...this.game.player.room.doors].sort().join(" ") || "-";
  }

  advice() {
    if (!(this.game instanceof Game)) return "?";
    const player = this.game.player;
    if (player.health === 0) return "over";
    if (player.room.foes.length === 0) return "safe";
    if (player.bag.includes("shield")) return "fight";
    return player.room.doors.length ? "leave" : "trapped";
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
