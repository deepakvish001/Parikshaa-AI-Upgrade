class Table {
  #points = new Map();
  add(team, points) {
    this.#points.set(team, this.points(team) + points);
  }

  points(team) {
    return this.#points.get(team) ?? 0;
  }
}

class MatchDay {
  constructor(table) {} // TODO
  play(home, away, goals) {
    return "";
  }

  winPoints() {
    throw new Error("write winPoints in your class");
  }

  mayStart(home, away) {
    return true;
  }

  mayGoOn(part, homeGoals, awayGoals) {
    return true;
  }

  accepts(homeGoals, awayGoals) {
    return true;
  }

  announce(result) {}
}

class LeagueDay extends MatchDay {
  winPoints() {
    return 0;
  }
}

class KnockoutDay extends MatchDay {
  winPoints() {
    return 0;
  }
}

// ---- The program around your classes. ----
let told = [];

class LimitDay extends LeagueDay {
  constructor(table, parts, gap) {
    super(table);
    this.parts = parts;
    this.gap = gap;
  }

  mayGoOn(part, homeGoals, awayGoals) {
    return part <= this.parts && Math.abs(homeGoals - awayGoals) < this.gap;
  }

  announce(result) {
    told.push(result);
  }
}

class GateDay extends KnockoutDay {
  constructor(table, team) {
    super(table);
    this.team = team;
  }

  mayStart(home, away) {
    return this.team !== home && this.team !== away;
  }

  announce(result) {
    told.push(result);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const table = new Table();
const out = [];
let day = new LeagueDay(table);
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "play") out.push(day.play(a[0], a[1], a.slice(3).map(Number)));
  else if (name === "points") out.push(table.points(a[0]));
  else if (name === "told") {
    out.push(told.join(" ") || "-");
    told = [];
  } else if (a[0] === "league") day = new LeagueDay(table);
  else if (a[0] === "knockout") day = new KnockoutDay(table);
  else if (a[0] === "limit") day = new LimitDay(table, Number(a[1]), Number(a[2]));
  else day = new GateDay(table, a[1]);
}

console.log(out.join("\n"));
