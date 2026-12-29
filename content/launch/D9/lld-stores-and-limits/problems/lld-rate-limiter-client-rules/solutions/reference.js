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

class FixedMeter extends Meter {
  #limit;
  #length;
  #window = 0;
  #used = 0;
  constructor(limit, length) {
    super();
    this.#limit = limit;
    this.#length = length;
  }
  tryTake(now) {
    const window = Math.floor(now / this.#length);
    if (window !== this.#window) {
      this.#window = window;
      this.#used = 0;
    }
    if (this.#used === this.#limit) return false;
    this.#used++;
    return true;
  }
}

class SlidingMeter extends Meter {
  #limit;
  #length;
  #log = [];
  constructor(limit, length) {
    super();
    this.#limit = limit;
    this.#length = length;
  }
  tryTake(now) {
    while (this.#log.length && this.#log[0] <= now - this.#length) this.#log.shift();
    if (this.#log.length >= this.#limit) return false;
    this.#log.push(now);
    return true;
  }
}

class BucketMeter extends Meter {
  #size;
  #every;
  #tokens;
  #last = 0;
  constructor(size, every) {
    super();
    this.#size = size;
    this.#every = every;
    this.#tokens = size;
  }
  tryTake(now) {
    const back = Math.floor(now / this.#every) - Math.floor(this.#last / this.#every);
    this.#tokens = Math.min(this.#size, this.#tokens + back);
    this.#last = now;
    if (this.#tokens === 0) return false;
    this.#tokens--;
    return true;
  }
}

class FixedWindow extends Rule {
  #numbers;
  constructor(limit, length) {
    super();
    this.#numbers = [limit, length];
  }
  newMeter() {
    return new FixedMeter(...this.#numbers);
  }
}

class SlidingLog extends Rule {
  #numbers;
  constructor(limit, length) {
    super();
    this.#numbers = [limit, length];
  }
  newMeter() {
    return new SlidingMeter(...this.#numbers);
  }
}

class TokenBucket extends Rule {
  #numbers;
  constructor(size, every) {
    super();
    this.#numbers = [size, every];
  }
  newMeter() {
    return new BucketMeter(...this.#numbers);
  }
}

class RateLimiter {
  #default;
  #own = new Map();
  #meters = new Map();
  #denied = new Map();
  constructor(defaultRule) {
    this.#default = defaultRule;
  }
  allow(client, now) {
    if (!this.#meters.has(client)) {
      const rule = this.#own.get(client) ?? this.#default;
      this.#meters.set(client, rule.newMeter());
    }
    const ok = this.#meters.get(client).tryTake(now);
    if (!ok) this.#denied.set(client, this.denied(client) + 1);
    return ok;
  }
  setRule(client, rule) {
    this.#own.set(client, rule);
    this.#meters.delete(client);
  }
  clearRule(client) {
    if (!this.#own.delete(client)) return false;
    this.#meters.delete(client);
    return true;
  }
  denied(client) {
    return this.#denied.get(client) ?? 0;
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
