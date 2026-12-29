class Player {
  #name;
  #goals = 0;
  #team = null;
  constructor(name) {
    this.#name = name;
  }
  name() {
    return this.#name;
  }
  score(n) {
    this.#goals += n;
  }
  goals() {
    return this.#goals;
  }
  team() {
    return this.#team;
  }
  setTeam(team) {
    this.#team = team;
  }
}

class Team {
  #name;
  #places;
  #players = [];
  constructor(name, places) {
    this.#name = name;
    this.#places = places;
  }
  name() {
    return this.#name;
  }
  sign(player) {
    const old = player.team();
    if (old === this || this.#players.length === this.#places) return false;
    if (old) old.release(player);
    this.#players.push(player);
    player.setTeam(this);
    return true;
  }
  release(player) {
    if (player.team() !== this) return false;
    this.#players = this.#players.filter((p) => p !== player);
    player.setTeam(null);
    return true;
  }
  players() {
    return this.#players.map((p) => p.name());
  }
  goals() {
    return this.#players.reduce((sum, p) => sum + p.goals(), 0);
  }
  disband() {
    for (const player of this.#players) player.setTeam(null);
    this.#players = [];
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const players = new Map();
const teams = new Map();
for (const row of rows.slice(1)) {
  const [name, a, b] = row.trim().split(" ");
  if (name === "player" || name === "team") {
    const all = name === "player" ? players : teams;
    if (all.has(a)) out.push("taken");
    else all.set(a, name === "player" ? new Player(a) : new Team(a, Number(b)));
    continue;
  }
  const both = name === "sign" || name === "release";
  const thing = (["score", "where", "scored"].includes(name) ? players : teams).get(a);
  if (!thing || (both && !players.has(b))) out.push("unknown");
  else if (name === "sign") out.push(thing.sign(players.get(b)) ? "yes" : "no");
  else if (name === "release") out.push(thing.release(players.get(b)) ? "yes" : "no");
  else if (name === "score") thing.score(Number(b));
  else if (name === "where") out.push(thing.team() ? thing.team().name() : "free");
  else if (name === "scored" || name === "goals") out.push(thing.goals());
  else if (name === "players") {
    const names = thing.players();
    out.push(names.join(" ") || "-");
    names.length = 0;
  } else {
    thing.disband();
    teams.delete(a);
  }
}
console.log(out.join("\n"));
