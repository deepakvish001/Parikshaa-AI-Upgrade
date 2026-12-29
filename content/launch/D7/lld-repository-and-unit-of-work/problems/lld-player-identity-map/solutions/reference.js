class Row {
  constructor(id, team, points) {
    this.id = id;
    this.team = team;
    this.points = points;
  }
}

class Player {
  constructor(id, team, points) {
    this.id = id;
    this.team = team;
    this.points = points;
  }
}

class PlayerTable {
  rowById(id) {
    throw new Error("a table knows how");
  }
  rowsOfTeam(team) {
    throw new Error("a table knows how");
  }
}

class PlayerRepository {
  #table;
  #loaded = new Map();
  constructor(table) {
    this.#table = table;
  }
  byId(id) {
    if (this.#loaded.has(id)) return this.#loaded.get(id);
    const row = this.#table.rowById(id);
    return row ? this.#playerOf(row) : null;
  }
  ofTeam(team) {
    return this.#table.rowsOfTeam(team).map((row) => this.#playerOf(row));
  }
  forget() {
    this.#loaded.clear();
  }
  #playerOf(row) {
    if (!this.#loaded.has(row.id)) {
      this.#loaded.set(row.id, new Player(row.id, row.team, row.points));
    }
    return this.#loaded.get(row.id);
  }
}

// ---- The program around your classes. ----
class ClubTable extends PlayerTable {
  #rows = new Map();
  reads = 0;
  put(id, team, points) {
    const known = this.#rows.get(id);
    this.#rows.set(id, new Row(id, known ? known.team : team, points));
  }
  rowById(id) {
    this.reads++;
    return this.#rows.get(id) ?? null;
  }
  rowsOfTeam(team) {
    const ids = [...this.#rows.keys()].sort();
    return ids.map((id) => this.#rows.get(id)).filter((r) => r.team === team);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const table = new ClubTable();
const repos = [new PlayerRepository(table), new PlayerRepository(table)];
let repo = repos[0];
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "put") table.put(a[0], a[1], Number(a[2]));
  else if (name === "use") repo = repos[Number(a[0]) - 1];
  else if (name === "forget") repo.forget();
  else if (name === "reads") out.push(table.reads);
  else if (name === "team") out.push(repo.ofTeam(a[0]).map((p) => `${p.id}:${p.points}`).join(" ") || "-");
  else {
    const player = repo.byId(a[0]);
    if (!player) out.push("none");
    else if (name === "same") out.push(repo.ofTeam(player.team).includes(player) ? "same" : "different");
    else {
      if (name === "add") player.points += Number(a[1]);
      out.push(player.points);
    }
  }
}
console.log(out.join("\n"));
