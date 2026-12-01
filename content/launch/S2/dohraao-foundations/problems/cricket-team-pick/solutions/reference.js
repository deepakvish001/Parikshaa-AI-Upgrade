const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

class Player {
  constructor(name, runs, wickets) {
    this.name = name;
    this.runs = runs;
    this.wickets = wickets;
  }

  score() {
    return this.runs + 20 * this.wickets;
  }
}

// One pass, three bests. Strict > keeps the first player on every tie.
function pickTeam(players) {
  let bat = null, bowl = null, allr = null; // fresh for every test case
  for (const p of players) {
    if (bat === null || p.runs > bat.runs) bat = p;
    if (p.wickets > 0 && (bowl === null || p.wickets > bowl.wickets)) bowl = p;
    if (allr === null || p.score() > allr.score()) allr = p;
  }
  return bat.name + " " + (bowl === null ? "NONE" : bowl.name) + " " + allr.name;
}

function main() {
  let pos = 0;
  const t = Number(data[pos++]);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = Number(data[pos++]);
    const players = [];
    for (let i = 0; i < n; i++) {
      players.push(new Player(data[pos], Number(data[pos + 1]), Number(data[pos + 2])));
      pos += 3;
    }
    out.push(pickTeam(players));
  }
  process.stdout.write(out.join("\n") + "\n");
}

main();
