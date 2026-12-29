class Fighter {
  power() {
    throw new Error("write power in your class");
  }

  shield() {
    throw new Error("write shield in your class");
  }
}

class Ability extends Fighter {
  #inside = null;
  wrap(fighter) {
    this.#inside = fighter;
  }

  inside() {
    return this.#inside;
  }

  power() {
    return this.#inside.power();
  }

  shield() {
    return this.#inside.shield();
  }
}

class Strong extends Ability {
  constructor(add) {
    super(); // TODO
  }
}

class Rage extends Ability {
}

class Player {
  constructor(body) {}
  gain(ability) {
    return false;
  }

  lose(ability) {
    return false;
  }

  power() {
    return 0;
  }

  shield() {
    return 0;
  }
}

// ---- The program around your classes. ----
class Body extends Fighter {
  p = 10;
  s = 10;
  power() {
    return this.p;
  }

  shield() {
    return this.s;
  }
}

class Cap extends Ability {
  constructor(limit) {
    super();
    this.limit = limit;
  }

  power() {
    return Math.min(this.limit, this.inside().power());
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const bodies = { a: new Body(), b: new Body() };
const players = { a: new Player(bodies.a), b: new Player(bodies.b) };
const abilities = new Map();
for (const row of rows.slice(1)) {
  const [name, x, y, z] = row.trim().split(" ");
  if (name === "strong") abilities.set(x, new Strong(Number(y)));
  else if (name === "rage") abilities.set(x, new Rage());
  else if (name === "cap") abilities.set(x, new Cap(Number(y)));
  else if (name === "gain") out.push(players[x].gain(abilities.get(y)) ? "yes" : "no");
  else if (name === "lose") out.push(players[x].lose(abilities.get(y)) ? "yes" : "no");
  else if (name === "train") {
    bodies[x].p += Number(y);
    bodies[x].s += Number(z);
  } else if (name === "at") out.push(abilities.get(x).inside() === null ? "free" : abilities.get(x).power());
  else out.push(name === "power" ? players[x].power() : players[x].shield());
}

console.log(out.join("\n"));
