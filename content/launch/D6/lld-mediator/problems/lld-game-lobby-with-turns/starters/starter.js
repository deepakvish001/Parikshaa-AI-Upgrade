class Guest {
  name() {
    throw new Error("write name in your class");
  }

  tell(news) {
    throw new Error("write tell in your class");
  }
}

// A Table has sit(guest), ready(name), play(name, points) and leave(name).
class Table {}

class Player extends Guest {
  constructor(name, table) {
    super(); // TODO
  }

  name() {
    return "";
  }

  tell(news) {}
  news() {
    return [];
  }

  sit() {
    return "";
  }

  ready() {
    return "";
  }

  play(points) {
    return "";
  }

  leave() {
    return "";
  }
}

class Lobby extends Table {
  constructor(seats, target) {
    super();
  }

  sit(guest) {
    return "";
  }

  ready(name) {
    return "";
  }

  play(name, points) {
    return "";
  }

  leave(name) {
    return "";
  }

  seated() {
    return [];
  }

  turn() {
    return "";
  }

  score(name) {
    return 0;
  }
}

// ---- The program around your classes. ----
const out = [];

class Robot extends Guest {
  constructor(name, table, points) {
    super();
    this.id = name;
    this.table = table;
    this.points = points;
  }

  name() {
    return this.id;
  }

  tell(news) {
    if (news !== "turn") return;
    out.push(`${this.id} plays ${this.points}`);
    this.table.play(this.id, this.points);
  }

  sit() {
    return this.table.sit(this);
  }

  ready() {
    return this.table.ready(this.id);
  }

  leave() {
    return this.table.leave(this.id);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const lobbies = new Map();
const guests = new Map();
for (const row of rows.slice(1)) {
  const [c, name, a, b] = row.trim().split(" ");
  const g = guests.get(name);
  if (c === "lobby") lobbies.set(name, new Lobby(Number(a), Number(b)));
  else if (c === "guest") guests.set(name, new Player(name, lobbies.get(a)));
  else if (c === "robot") guests.set(name, new Robot(name, lobbies.get(a), Number(b)));
  else if (c === "play") out.push(g.play(Number(a)));
  else if (c === "news") out.push(g.news().join(" ") || "-");
  else if (c === "table") {
    const lobby = lobbies.get(name);
    const names = lobby.seated();
    const line = names.map((n) => `${n}:${lobby.score(n)}`).join(" ");
    names.length = 0;
    out.push(`${line || "-"} | ${lobby.turn() || "-"}`);
  } else out.push(c === "sit" ? g.sit() : c === "ready" ? g.ready() : g.leave());
}

console.log(out.join("\n"));
