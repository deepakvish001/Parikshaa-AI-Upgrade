class Clock {
  now() {
    throw new Error("write now in your class");
  }
}

class StepRule {
  step(price) {
    throw new Error("write step in your class");
  }
}

class Watcher {
  outbid(item, name, price) {}
  sold(item, name, price) {}
  unsold(item) {}
}

class AuctionHouse {
  constructor(clock, watcher, extra) {} // TODO
  open(item, start, reserve, minutes, rule) {
    return false;
  }

  next(item) {
    return 0;
  }

  price(item) {
    return 0;
  }

  leader(item) {
    return "";
  }

  ends(item) {
    return 0;
  }

  bid(item, name, amount) {
    return "";
  }

  autoBid(item, name, limit) {
    return "";
  }

  stop(item, name) {
    return false;
  }

  closeEnded() {
    return 0;
  }
}

// ---- The program around your classes. ----
class HandClock extends Clock {
  time = 0;
  now() {
    return this.time;
  }
}

class FlatStep extends StepRule {
  constructor(x) {
    super();
    this.x = x;
  }

  step(price) {
    return this.x;
  }
}

class PercentStep extends StepRule {
  constructor(x) {
    super();
    this.x = x;
  }

  step(price) {
    return Math.max(1, Math.floor((price * this.x) / 100));
  }
}

const out = [];
class Printer extends Watcher {
  outbid(item, name, price) {
    out.push(`outbid ${item} ${name} ${price}`);
  }

  sold(item, name, price) {
    out.push(`sold ${item} ${name} ${price}`);
  }

  unsold(item) {
    out.push(`unsold ${item}`);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const clock = new HandClock();
const house = new AuctionHouse(clock, new Printer(), Number(rows[0].split(" ")[1]));
for (const row of rows.slice(1)) {
  const [name, item, ...a] = row.trim().split(" ");
  let answer;
  if (name === "time") {
    clock.time = Number(item);
    continue;
  } else if (name === "open") {
    const rule = a[3] === "flat" ? new FlatStep(Number(a[4])) : new PercentStep(Number(a[4]));
    answer = house.open(item, Number(a[0]), Number(a[1]), Number(a[2]), rule);
  } else if (name === "bid") answer = house.bid(item, a[0], Number(a[1]));
  else if (name === "auto") answer = house.autoBid(item, a[0], Number(a[1]));
  else if (name === "stop") answer = house.stop(item, a[0]);
  else if (name === "close") answer = house.closeEnded();
  else answer = house[name](item);
  out.push(answer === true ? "ok" : answer === false ? "no" : answer);
}

console.log(out.join("\n"));
