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
  #runs;
  constructor(runs) {
    super();
    this.#runs = runs;
  }
  teamRuns() {
    return this.#runs;
  }
  batterRuns() {
    return this.#runs;
  }
  ran() {
    return this.#runs === 4 || this.#runs === 6 ? 0 : this.#runs;
  }
}

class Wide extends Ball {
  #ran;
  constructor(ran) {
    super();
    this.#ran = ran;
  }
  teamRuns() {
    return 1 + this.#ran;
  }
  ran() {
    return this.#ran;
  }
  counts() {
    return false;
  }
}

class NoBall extends Hit {
  teamRuns() {
    return 1 + super.teamRuns();
  }
  counts() {
    return false;
  }
}

class Byes extends Ball {
  #ran;
  constructor(ran) {
    super();
    this.#ran = ran;
  }
  teamRuns() {
    return this.#ran;
  }
  ran() {
    return this.#ran;
  }
}

class Out extends Ball {
  teamRuns() {
    return 0;
  }
  isOut() {
    return true;
  }
}

const BALLS_IN_OVER = 6;

class Innings {
  #players;
  #overs;
  #target;
  #balls = [];
  #made;
  #runs;
  #wickets;
  #counted;
  #facing;
  #other;
  #next;
  constructor(players, overs, target) {
    this.#players = [...players];
    this.#overs = overs;
    this.#target = target;
    this.#start();
  }
  bowl(ball) {
    if (this.result() !== "playing") return false;
    this.#balls.push(ball);
    this.#apply(ball);
    return true;
  }
  undo() {
    if (this.#balls.length === 0) return false;
    this.#balls.pop();
    this.#start();
    for (const ball of this.#balls) this.#apply(ball);
    return true;
  }
  result() {
    if (this.#target > 0 && this.#runs >= this.#target) return "target";
    if (this.#wickets === this.#players.length - 1) return "all-out";
    return this.#counted === this.#overs * BALLS_IN_OVER ? "overs-done" : "playing";
  }
  score() {
    const balls = this.#counted % BALLS_IN_OVER;
    return `${this.#runs}/${this.#wickets} ${(this.#counted - balls) / BALLS_IN_OVER}.${balls}`;
  }
  batting() {
    return [this.#facing, this.#other].filter((i) => i < this.#players.length).map((i) => this.#players[i]);
  }
  runsOf(player) {
    const at = this.#players.indexOf(player);
    return at < 0 ? -1 : this.#made[at];
  }
  extras() {
    return this.#runs - this.#made.reduce((sum, runs) => sum + runs, 0);
  }
  #start() {
    this.#runs = this.#wickets = this.#counted = 0;
    this.#made = this.#players.map(() => 0);
    [this.#facing, this.#other, this.#next] = [0, 1, 2];
  }
  #changeEnds() {
    [this.#facing, this.#other] = [this.#other, this.#facing];
  }
  #apply(ball) {
    const faced = this.#facing;
    this.#runs += ball.teamRuns();
    this.#made[faced] += ball.batterRuns();
    if (ball.ran() % 2 === 1) this.#changeEnds();
    if (ball.isOut()) {
      this.#wickets++;
      if (this.#facing === faced) this.#facing = this.#next;
      else this.#other = this.#next;
      this.#next++;
    }
    if (ball.counts() && ++this.#counted % BALLS_IN_OVER === 0) this.#changeEnds();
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
