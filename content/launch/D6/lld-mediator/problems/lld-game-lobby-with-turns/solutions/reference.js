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
  #name;
  #table;
  #news = [];
  constructor(name, table) {
    super();
    this.#name = name;
    this.#table = table;
  }
  name() {
    return this.#name;
  }
  tell(news) {
    this.#news.push(news);
  }
  news() {
    const fresh = this.#news;
    this.#news = [];
    return fresh;
  }
  sit() {
    return this.#table.sit(this);
  }
  ready() {
    return this.#table.ready(this.#name);
  }
  play(points) {
    return this.#table.play(this.#name, points);
  }
  leave() {
    return this.#table.leave(this.#name);
  }
}

class Lobby extends Table {
  #seats;
  #target;
  #guests = new Map();
  #ready = new Set();
  #scores = new Map();
  #turn = "";
  constructor(seats, target) {
    super();
    this.#seats = seats;
    this.#target = target;
  }
  sit(guest) {
    if (this.#guests.has(guest.name())) return "again";
    if (this.#turn) return "playing";
    if (this.#guests.size === this.#seats) return "full";
    this.#tellAll("joined:" + guest.name());
    this.#guests.set(guest.name(), guest);
    return "sat";
  }
  ready(name) {
    if (!this.#guests.has(name)) return "unknown";
    if (this.#turn) return "playing";
    if (this.#ready.has(name)) return "again";
    this.#ready.add(name);
    return this.#startIfAllReady() ? "started" : "ready";
  }
  play(name, points) {
    if (!this.#guests.has(name)) return "unknown";
    if (!this.#turn) return "not-playing";
    if (this.#turn !== name) return "not-your-turn";
    this.#scores.set(name, this.score(name) + points);
    if (this.score(name) >= this.#target) {
      this.#end(name);
      return "won";
    }
    this.#giveTurn(this.#nextAfter(name));
    return "played";
  }
  leave(name) {
    if (!this.#guests.has(name)) return "unknown";
    const following = this.#nextAfter(name);
    this.#guests.delete(name);
    this.#ready.delete(name);
    this.#scores.delete(name);
    this.#tellAll("left:" + name);
    if (!this.#turn) this.#startIfAllReady();
    else if (this.#guests.size === 1) this.#end(following);
    else if (this.#turn === name) this.#giveTurn(following);
    return "left";
  }
  seated() {
    return [...this.#guests.keys()];
  }
  turn() {
    return this.#turn;
  }
  score(name) {
    return this.#scores.get(name) ?? 0;
  }
  #startIfAllReady() {
    if (this.#guests.size < 2 || this.#ready.size < this.#guests.size) return false;
    this.#tellAll("start");
    this.#giveTurn(this.seated()[0]);
    return true;
  }
  #end(winner) {
    this.#turn = "";
    this.#ready.clear();
    this.#scores.clear();
    this.#tellAll("won:" + winner);
  }
  #nextAfter(name) {
    const names = this.seated();
    return names[(names.indexOf(name) + 1) % names.length];
  }
  #giveTurn(name) {
    this.#turn = name;
    this.#guests.get(name).tell("turn");
  }
  #tellAll(news) {
    for (const guest of this.#guests.values()) guest.tell(news);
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
