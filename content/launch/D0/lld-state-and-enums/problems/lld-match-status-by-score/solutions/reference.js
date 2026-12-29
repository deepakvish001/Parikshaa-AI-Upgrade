const Status = Object.freeze({
  SCHEDULED: "SCHEDULED",
  PLAYING: "PLAYING",
  EXTRA_TIME: "EXTRA_TIME",
  SHOOTOUT: "SHOOTOUT",
  FINISHED: "FINISHED",
  ABANDONED: "ABANDONED",
});

class Match {
  #teams;
  #knockout;
  #status = Status.SCHEDULED;
  #goals = [0, 0];
  #shootout = [0, 0];
  constructor(home, away, knockout) {
    this.#teams = [home, away];
    this.#knockout = knockout;
  }
  status() {
    return this.#status;
  }
  allowed() {
    const level = this.#goals[0] === this.#goals[1];
    switch (this.#status) {
      case Status.SCHEDULED:
        return [Status.PLAYING, Status.ABANDONED];
      case Status.PLAYING:
        return [this.#knockout && level ? Status.EXTRA_TIME : Status.FINISHED, Status.ABANDONED];
      case Status.EXTRA_TIME:
        return [level ? Status.SHOOTOUT : Status.FINISHED, Status.ABANDONED];
      case Status.SHOOTOUT:
        return this.#shootout[0] === this.#shootout[1] ? [Status.ABANDONED] : [Status.FINISHED, Status.ABANDONED];
      default:
        return [];
    }
  }
  moveTo(status) {
    if (!this.allowed().includes(status)) return false;
    this.#status = status;
    return true;
  }
  goal(team) {
    return this.#change(team, 1);
  }
  cancelGoal(team) {
    return this.#change(team, -1);
  }
  score() {
    return this.#goals.join("-");
  }
  shootout() {
    return this.#shootout.join("-");
  }
  winner() {
    const [home, away] = this.#goals[0] === this.#goals[1] ? this.#shootout : this.#goals;
    if (this.#status !== Status.FINISHED || home === away) return "-";
    return this.#teams[home > away ? 0 : 1];
  }
  #change(team, by) {
    const running = [Status.PLAYING, Status.EXTRA_TIME, Status.SHOOTOUT].includes(this.#status);
    const side = this.#teams.indexOf(team);
    const count = this.#status === Status.SHOOTOUT ? this.#shootout : this.#goals;
    if (!running || side < 0 || count[side] + by < 0) return false;
    count[side] += by;
    return true;
  }
}

// ---- The program around your class. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const matches = new Map();
for (const row of rows.slice(1)) {
  const [command, id, a, b] = row.trim().split(" ");
  const match = matches.get(id);
  if (command === "league" || command === "knockout") matches.set(id, new Match(a, b, command === "knockout"));
  else if (command === "show") out.push([match.status(), match.score(), match.shootout(), match.winner()].join(" "));
  else if (command === "allowed") {
    const got = match.allowed();
    out.push(got.join(" ") || "-");
    got.length = 0;
  } else {
    const done = command === "move" ? match.moveTo(Status[a]) : command === "goal" ? match.goal(a) : match.cancelGoal(a);
    out.push(done ? "yes" : "no");
  }
}
console.log(out.join("\n"));
