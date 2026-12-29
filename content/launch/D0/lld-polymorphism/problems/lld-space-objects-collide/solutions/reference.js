class SpaceObject {
  life() {
    throw new Error("write life in your class");
  }
  lose(amount) {
    throw new Error("write lose in your class");
  }
  meet(other) {
    throw new Error("write meet in your class");
  }
  meetRock(rock) {
    throw new Error("write meetRock in your class");
  }
  meetShip(ship) {
    throw new Error("write meetShip in your class");
  }
  meetMine(mine) {
    throw new Error("write meetMine in your class");
  }
}

// What rock, ship and mine have in common: a life that ends at 0.
class Body extends SpaceObject {
  #life;
  constructor(life) {
    super();
    this.#life = life;
  }
  life() {
    return this.#life;
  }
  lose(amount) {
    this.#life = Math.max(0, this.#life - amount);
  }
}

class Rock extends Body {
  meet(other) {
    return other.meetRock(this);
  }
  meetRock(rock) {
    const [own, theirs] = [this.life(), rock.life()];
    this.lose(theirs);
    rock.lose(own);
    return "crash";
  }
  meetShip(ship) {
    ship.lose(this.life());
    this.lose(this.life());
    return "hit";
  }
  meetMine(mine) {
    this.lose(mine.life());
    mine.lose(mine.life());
    return "blast";
  }
}

class Ship extends Body {
  meet(other) {
    return other.meetShip(this);
  }
  meetRock(rock) {
    return rock.meetShip(this);
  }
  meetShip(ship) {
    this.lose(1);
    ship.lose(1);
    return "bump";
  }
  meetMine(mine) {
    this.lose(2 * mine.life());
    mine.lose(mine.life());
    return "boom";
  }
}

class Mine extends Body {
  meet(other) {
    return other.meetMine(this);
  }
  meetRock(rock) {
    return rock.meetMine(this);
  }
  meetShip(ship) {
    return ship.meetMine(this);
  }
  meetMine(mine) {
    return "drift";
  }
}

// ---- The program around your classes. ----
class Cloud extends SpaceObject {
  life() {
    return 1;
  }
  lose(amount) {}
  meet(other) {
    other.lose(1);
    return "fog";
  }
  meetRock(rock) {
    rock.lose(2);
    return "soak";
  }
  meetShip(ship) {
    return "hide";
  }
  meetMine(mine) {
    mine.lose(mine.life());
    return "fizzle";
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const kinds = { rock: Rock, ship: Ship, mine: Mine, cloud: Cloud };
const space = new Map();
for (const row of rows.slice(1)) {
  const [name, a, b] = row.trim().split(" ");
  if (name in kinds) space.set(a, new kinds[name](Number(b)));
  else if (name === "life") out.push(space.get(a).life());
  else {
    const [x, y] = [space.get(a), space.get(b)];
    if (x.life() > 0 && y.life() > 0) {
      const word = x.meet(y);
      out.push(`${word} ${x.life()} ${y.life()}`);
    } else out.push("gone");
  }
}
console.log(out.join("\n"));
