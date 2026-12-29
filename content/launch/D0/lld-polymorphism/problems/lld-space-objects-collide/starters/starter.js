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

class Rock extends SpaceObject {
  constructor(size) {
    super(); // TODO
  }

  life() {
    return 0;
  }

  lose(amount) {}
  meet(other) {
    return "";
  }

  meetRock(rock) {
    return "";
  }

  meetShip(ship) {
    return "";
  }

  meetMine(mine) {
    return "";
  }
}

class Ship extends SpaceObject {
  constructor(shield) {
    super();
  }

  life() {
    return 0;
  }

  lose(amount) {}
  meet(other) {
    return "";
  }

  meetRock(rock) {
    return "";
  }

  meetShip(ship) {
    return "";
  }

  meetMine(mine) {
    return "";
  }
}

class Mine extends SpaceObject {
  constructor(power) {
    super();
  }

  life() {
    return 0;
  }

  lose(amount) {}
  meet(other) {
    return "";
  }

  meetRock(rock) {
    return "";
  }

  meetShip(ship) {
    return "";
  }

  meetMine(mine) {
    return "";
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
