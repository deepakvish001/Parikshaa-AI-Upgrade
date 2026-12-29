class Meter {
  tryTake(now) {
    throw new Error("write tryTake in your class");
  }
}

class Rule {
  newMeter() {
    throw new Error("write newMeter in your class");
  }
}

class FixedWindow extends Rule {
  constructor(limit, length) {
    super(); // TODO
  }

  newMeter() {
    return new Meter();
  }
}

class SlidingLog extends Rule {
  constructor(limit, length) {
    super();
  }

  newMeter() {
    return new Meter();
  }
}

class TokenBucket extends Rule {
  constructor(size, every) {
    super();
  }

  newMeter() {
    return new Meter();
  }
}

class RateLimiter {
  constructor(defaultRule) {}
  allow(client, now) {
    return false;
  }

  setRule(client, rule) {}
  clearRule(client) {
    return false;
  }

  denied(client) {
    return 0;
  }
}

// ---- The program around your classes. ----
class PauseMeter extends Meter {
  constructor(gap) {
    super();
    this.gap = gap;
    this.free = 0;
  }

  tryTake(now) {
    if (now < this.free) return false;
    this.free = now + this.gap;
    return true;
  }
}

class Pause extends Rule {
  constructor(gap) {
    super();
    this.gap = gap;
  }

  newMeter() {
    return new PauseMeter(this.gap);
  }
}

const kinds = { fixed: FixedWindow, sliding: SlidingLog, bucket: TokenBucket, pause: Pause };
const usual = new FixedWindow(2, 10);
const limiters = { a: new RateLimiter(usual), b: new RateLimiter(usual) };
const rules = new Map();
const out = [];
let limiter = limiters.a;
for (const row of require("fs").readFileSync(0, "utf8").trim().split("\n").slice(1)) {
  const [name, who, ...rest] = row.trim().split(" ");
  if (name in kinds) rules.set(who, new kinds[name](...rest.map(Number)));
  else if (name === "use") limiter = limiters[who];
  else if (name === "set") limiter.setRule(who, rules.get(rest[0]));
  else if (name === "clear") out.push(limiter.clearRule(who) ? "yes" : "no");
  else if (name === "ask") out.push(limiter.allow(who, Number(rest[0])) ? "yes" : "no");
  else out.push(limiter.denied(who));
}

console.log(out.join("\n"));
