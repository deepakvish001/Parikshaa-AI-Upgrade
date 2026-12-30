class Matcher {
  constructor(reach, wait, fresh) {
    Object.assign(this, { reach, wait, fresh });
    this.places = new Map(); // driver -> { x, y, when }
    this.cells = new Map(); // a number for each cell -> the drivers standing there
    this.pickups = new Map(); // ride -> { x, y }
    this.asked = new Map(); // ride -> every driver it was offered to
    this.open = new Map(); // ride -> the driver who has its open offer
    this.engaged = new Set(); // drivers with an open offer or a rider
    this.riding = new Set(); // drivers with a rider
    this.made = new Map(); // second -> the offers made in it
  }

  cell({ x, y }) {
    return [Math.floor(x / this.reach), Math.floor(y / this.reach)];
  }

  /** One number for a column and a row: no row passes 10^6 + 1. */
  key([column, row]) {
    return column * 2_000_000 + row;
  }

  at(now, driver, x, y) {
    if (this.places.has(driver)) this.cells.get(this.key(this.cell(this.places.get(driver)))).delete(driver);
    this.places.set(driver, { x, y, when: now });
    const key = this.key(this.cell({ x, y }));
    if (!this.cells.has(key)) this.cells.set(key, new Set());
    this.cells.get(key).add(driver);
  }

  /** The one search: nine cells hold everyone within reach. */
  nearest(now, ride) {
    const pickup = this.pickups.get(ride);
    const asked = this.asked.get(ride);
    const [column, row] = this.cell(pickup);
    let best = null;
    let shortest = this.reach ** 2;
    for (let c = column - 1; c <= column + 1; c++) {
      for (let r = row - 1; r <= row + 1; r++) {
        for (const driver of this.cells.get(this.key([c, r])) ?? []) {
          if (this.engaged.has(driver) || asked.has(driver)) continue;
          const { x, y, when } = this.places.get(driver);
          const gap = (x - pickup.x) ** 2 + (y - pickup.y) ** 2;
          if (gap > shortest || now - when > this.fresh) continue;
          if (best === null || gap < shortest || driver < best) [best, shortest] = [driver, gap];
        }
      }
    }
    return best;
  }

  offer(now, ride) {
    const driver = this.nearest(now, ride);
    if (driver !== null) {
      this.open.set(ride, driver);
      this.engaged.add(driver);
      this.asked.get(ride).add(driver);
      if (!this.made.has(now)) this.made.set(now, []);
      this.made.get(now).push({ ride, driver });
    }
    return { ride, driver };
  }

  end(ride) {
    this.engaged.delete(this.open.get(ride));
    this.open.delete(ride);
  }

  ask(now, ride, x, y) {
    this.pickups.set(ride, { x, y });
    this.asked.set(ride, new Set());
    return [this.offer(now, ride)];
  }

  yes(now, driver, ride) {
    if (this.open.get(ride) !== driver) return false;
    this.open.delete(ride);
    this.riding.add(driver);
    return true;
  }

  no(now, driver, ride) {
    if (this.open.get(ride) !== driver) return [];
    this.end(ride);
    return [this.offer(now, ride)];
  }

  done(now, driver) {
    if (this.riding.delete(driver)) this.engaged.delete(driver);
  }

  tick(now) {
    const made = this.made.get(now - this.wait) ?? [];
    this.made.delete(now - this.wait);
    const ended = made.filter(({ ride, driver }) => this.open.get(ride) === driver).map(({ ride }) => ride);
    ended.sort((a, b) => a - b);
    ended.forEach((ride) => this.end(ride));
    return ended.map((ride) => this.offer(now, ride));
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const matcher = new Matcher(...lines[1].split(" ").map(Number));
  const out = [];
  const show = (now, offers) => {
    for (const { ride, driver } of offers) out.push(`${now} ${ride} ${driver === null ? "nobody" : `offered ${driver}`}`);
  };
  let clock = -1;
  for (const line of lines.slice(2)) {
    const [word, ...numbers] = line.split(" ");
    const [now, ...rest] = numbers.map(Number);
    while (clock < now) {
      clock += 1;
      show(clock, matcher.tick(clock));
    }
    if (word === "at") matcher.at(now, ...rest);
    else if (word === "ask") show(now, matcher.ask(now, ...rest));
    else if (word === "no") show(now, matcher.no(now, ...rest));
    else if (word === "done") matcher.done(now, ...rest);
    else {
      const [driver, ride] = rest;
      out.push(`${now} ${ride} ${matcher.yes(now, driver, ride) ? "taken" : "late"} ${driver}`);
    }
  }
  console.log(out.join("\n"));
}

main();
