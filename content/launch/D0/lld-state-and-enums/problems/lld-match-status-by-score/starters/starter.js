const Status = Object.freeze({
  SCHEDULED: "SCHEDULED",
  PLAYING: "PLAYING",
  EXTRA_TIME: "EXTRA_TIME",
  SHOOTOUT: "SHOOTOUT",
  FINISHED: "FINISHED",
  ABANDONED: "ABANDONED",
});

class Match {
  constructor(home, away, knockout) {} // TODO
  status() {
    return Status.SCHEDULED;
  }

  allowed() {
    return [];
  }

  moveTo(status) {
    return false;
  }

  goal(team) {
    return false;
  }

  cancelGoal(team) {
    return false;
  }

  score() {
    return "0-0";
  }

  shootout() {
    return "0-0";
  }

  winner() {
    return "-";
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
