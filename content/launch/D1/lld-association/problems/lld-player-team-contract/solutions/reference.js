class Contract {
  #player;
  #team;
  #season;
  #fee;
  constructor(player, team, season, fee) {
    this.#player = player;
    this.#team = team;
    this.#season = season;
    this.#fee = fee;
  }
  player() {
    return this.#player;
  }
  team() {
    return this.#team;
  }
  season() {
    return this.#season;
  }
  fee() {
    return this.#fee;
  }
  changeFee(fee) {
    const others = this.#team.spent(this.#season) - this.#fee;
    if (others + fee > this.#team.budget()) return false;
    this.#fee = fee;
    return true;
  }
}

class Player {
  #name;
  #bySeason = new Map();
  constructor(name) {
    this.#name = name;
  }
  name() {
    return this.#name;
  }
  contractIn(season) {
    return this.#bySeason.get(season) || null;
  }
  contracts() {
    return [...this.#bySeason.values()].sort((a, b) => a.season() - b.season());
  }
  earned() {
    return this.contracts().reduce((sum, c) => sum + c.fee(), 0);
  }
  // add and remove: only for Team
  add(contract) {
    this.#bySeason.set(contract.season(), contract);
  }
  remove(contract) {
    this.#bySeason.delete(contract.season());
  }
}

class Team {
  #name;
  #budget;
  #contracts = [];
  constructor(name, budget) {
    this.#name = name;
    this.#budget = budget;
  }
  name() {
    return this.#name;
  }
  budget() {
    return this.#budget;
  }
  sign(player, season, fee) {
    if (player.contractIn(season)) return "taken";
    if (this.spent(season) + fee > this.#budget) return "budget";
    const contract = new Contract(player, this, season, fee);
    this.#contracts.push(contract);
    player.add(contract);
    return "ok";
  }
  cancel(player, season) {
    const contract = player.contractIn(season);
    if (contract === null || contract.team() !== this) return false;
    this.#contracts.splice(this.#contracts.indexOf(contract), 1);
    player.remove(contract);
    return true;
  }
  contracts(season) {
    return this.#contracts.filter((c) => c.season() === season);
  }
  spent(season) {
    return this.contracts(season).reduce((sum, c) => sum + c.fee(), 0);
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
