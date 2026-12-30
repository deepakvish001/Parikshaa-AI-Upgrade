// ---- Given to you: call score(user, server). ----
const scores = new Map(); // each pair is worked out once
function score(user, server) {
  const words = `${user}/${server}`;
  if (!scores.has(words)) {
    let h = 0;
    for (const character of words) h = (h + character.charCodeAt(0)) ** 2 % 1000003;
    scores.set(words, h);
  }
  return scores.get(words);
}

class Sticky {
  constructor() {
    this.servers = new Set();
    this.home = new Map(); // user -> server or null, in the order of the first visits
  }

  /** Whether the user belongs to this server rather than to the other one, which may be null. */
  wins(user, server, other) {
    if (other === null) return true;
    const ahead = score(user, server) - score(user, other);
    return ahead > 0 || (ahead === 0 && server < other);
  }

  best(user) {
    let best = null;
    for (const server of this.servers) if (this.wins(user, server, best)) best = server;
    return best;
  }

  visit(user) {
    if (!this.home.has(user)) this.home.set(user, this.best(user));
    return this.home.get(user);
  }

  up(server) {
    if (this.servers.has(server)) return [];
    this.servers.add(server);
    const moved = [...this.home].filter(([user, old]) => this.wins(user, server, old)).map(([user]) => user);
    for (const user of moved) this.home.set(user, server);
    return moved;
  }

  down(server) {
    if (!this.servers.delete(server)) return [];
    const moved = [...this.home].filter(([, old]) => old === server).map(([user]) => user);
    for (const user of moved) this.home.set(user, this.best(user));
    return moved;
  }
}

// ---- The program around your class. ----
function main() {
  const [, ...lines] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const sticky = new Sticky();
  const out = lines.map((line) => {
    const [word, name] = line.split(" ");
    if (word === "visit") return sticky.visit(name) ?? "none";
    const moved = word === "up" ? sticky.up(name) : sticky.down(name);
    return `moved ${moved.length > 0 ? moved.join(" ") : "nobody"}`;
  });
  console.log(out.join("\n"));
}

main();
