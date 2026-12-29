class Contract {
  constructor(player, team, season, fee) {} // TODO
  player() {
    return null;
  }

  team() {
    return null;
  }

  season() {
    return 0;
  }

  fee() {
    return 0;
  }

  changeFee(fee) {
    return false;
  }
}

class Player {
  constructor(name) {}
  name() {
    return "";
  }

  contractIn(season) {
    return null;
  }

  contracts() {
    return [];
  }

  earned() {
    return 0;
  }
}

class Team {
  constructor(name, budget) {}
  name() {
    return "";
  }

  budget() {
    return 0;
  }

  sign(player, season, fee) {
    return "";
  }

  cancel(player, season) {
    return false;
  }

  contracts(season) {
    return [];
  }

  spent(season) {
    return 0;
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const teams = new Map();
const players = new Map();
const player = (name) => players.get(name) || players.set(name, new Player(name)).get(name);
for (const row of rows.slice(1)) {
  const [what, a, ...b] = row.trim().split(" ");
  const team = teams.get(a);
  if (what === "team") teams.set(a, new Team(a, Number(b[0])));
  else if (what === "sign") out.push(team.sign(player(b[0]), Number(b[1]), Number(b[2])));
  else if (what === "cancel") out.push(team.cancel(player(b[0]), Number(b[1])) ? "yes" : "no");
  else if (what === "fee") {
    const c = player(a).contractIn(Number(b[0]));
    out.push(c === null ? "none" : c.changeFee(Number(b[1])) ? "yes" : "no");
  } else if (what === "squad") {
    out.push(team.contracts(Number(b[0])).map((c) => `${c.player().name()}:${c.fee()}`).join(" ") || "-");
  } else if (what === "career") {
    out.push(player(a).contracts().map((c) => `${c.season()}:${c.team().name()}:${c.fee()}`).join(" ") || "-");
  } else out.push(what === "spent" ? team.spent(Number(b[0])) : player(a).earned());
}

console.log(out.join("\n"));
