class Player {
  constructor(name) {} // TODO
  name() {
    return "";
  }

  score(n) {}
  goals() {
    return 0;
  }

  team() {
    return null;
  }
}

class Team {
  constructor(name, places) {}
  name() {
    return "";
  }

  sign(player) {
    return false;
  }

  release(player) {
    return false;
  }

  players() {
    return [];
  }

  goals() {
    return 0;
  }

  disband() {}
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
