class Ball {
  teamRuns() {
    throw new Error("write teamRuns in your class");
  }

  batterRuns() {
    return 0;
  }

  ran() {
    return 0;
  }

  counts() {
    return true;
  }

  isOut() {
    return false;
  }
}

class Hit extends Ball {
  constructor(runs) {
    super(); // TODO
  }

  teamRuns() {
    return 0;
  }
}

class Wide extends Ball {
  constructor(ran) {
    super();
  }

  teamRuns() {
    return 0;
  }
}

class NoBall extends Ball {
  constructor(runs) {
    super();
  }

  teamRuns() {
    return 0;
  }
}

class Byes extends Ball {
  constructor(ran) {
    super();
  }

  teamRuns() {
    return 0;
  }
}

class Out extends Ball {
  teamRuns() {
    return 0;
  }
}

class Innings {
  constructor(players, overs, target) {}
  bowl(ball) {
    return false;
  }

  undo() {
    return false;
  }

  result() {
    return "";
  }

  score() {
    return "";
  }

  batting() {
    return [];
  }

  runsOf(player) {
    return 0;
  }

  extras() {
    return 0;
  }
}

// ---- The program around your classes. ----
class RunOut extends Ball {
  constructor(times) {
    super();
    this.times = times;
  }

  teamRuns() {
    return this.times;
  }

  batterRuns() {
    return this.times;
  }

  ran() {
    return this.times;
  }

  isOut() {
    return true;
  }
}

class Penalty extends Ball {
  teamRuns() {
    return 5;
  }

  counts() {
    return false;
  }
}

const kinds = { hit: Hit, wide: Wide, noball: NoBall, byes: Byes, out: Out, runout: RunOut, penalty: Penalty };
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const lists = [["asha", "ravi"], ["asha", "ravi"]];
const games = lists.map((names) => new Innings(names, 1, 0));
let now = 0;
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  const game = games[now];
  if (name === "new") {
    lists[now] = a.slice(3);
    games[now] = new Innings(lists[now], Number(a[0]), Number(a[1]));
  } else if (name === "other") now = 1 - now;
  else if (name === "late") lists[now].push(a[0]);
  else if (name in kinds) {
    if (!game.bowl(new kinds[name](...a.map(Number)))) out.push("refused");
  } else if (name === "undo") out.push(game.undo() ? "undone" : "nothing");
  else if (name === "batting") out.push(game.batting().join(" "));
  else if (name === "runs") out.push(game.runsOf(a[0]));
  else out.push(game[name]());
}

console.log(out.join("\n"));
