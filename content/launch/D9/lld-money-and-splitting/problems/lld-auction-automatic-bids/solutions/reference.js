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

class Auction {
  #start;
  #reserve;
  #rule;
  #limits = new Map();
  price = 0;
  leader = "-";
  isOpen = true;
  constructor(item, start, reserve, end, rule) {
    this.item = item;
    this.end = end;
    this.#start = start;
    this.#reserve = reserve;
    this.#rule = rule;
  }
  next() {
    return this.price === 0 ? this.#start : this.price + this.#rule.step(this.price);
  }
  bid(name, amount) {
    if (name === this.leader) return "leading";
    if (amount < this.next()) return "low";
    this.price = amount;
    this.leader = name;
    this.#answer();
    return "ok";
  }
  autoBid(name, limit) {
    if (limit < this.next()) return "low";
    this.#limits.set(name, limit);
    this.#answer();
    return "ok";
  }
  stop(name) {
    return this.#limits.delete(name);
  }
  isSold() {
    return this.price >= this.#reserve;
  }
  #answer() {
    for (let name = this.#whoAnswers(); name !== null; name = this.#whoAnswers()) {
      this.price = this.next();
      this.leader = name;
    }
  }
  #whoAnswers() {
    const need = this.next();
    for (const [name, limit] of this.#limits) if (name !== this.leader && limit >= need) return name;
    return null;
  }
}

class AuctionHouse {
  #clock;
  #watcher;
  #extra;
  #auctions = new Map();
  constructor(clock, watcher, extra) {
    this.#clock = clock;
    this.#watcher = watcher;
    this.#extra = extra;
  }
  open(item, start, reserve, minutes, rule) {
    if (this.#auctions.has(item)) return false;
    this.#auctions.set(item, new Auction(item, start, reserve, this.#clock.now() + minutes, rule));
    return true;
  }
  next(item) {
    return this.#auctions.get(item)?.next() ?? 0;
  }
  price(item) {
    return this.#auctions.get(item)?.price ?? 0;
  }
  leader(item) {
    return this.#auctions.get(item)?.leader ?? "-";
  }
  ends(item) {
    return this.#auctions.get(item)?.end ?? 0;
  }
  bid(item, name, amount) {
    return this.#run(item, (auction) => auction.bid(name, amount));
  }
  autoBid(item, name, limit) {
    return this.#run(item, (auction) => auction.autoBid(name, limit));
  }
  stop(item, name) {
    return this.#auctions.get(item)?.stop(name) ?? false;
  }
  closeEnded() {
    const now = this.#clock.now();
    const ended = [...this.#auctions.values()].filter((a) => a.isOpen && a.end <= now);
    ended.sort((a, b) => a.end - b.end);
    for (const a of ended) {
      a.isOpen = false;
      if (a.isSold()) this.#watcher.sold(a.item, a.leader, a.price);
      else this.#watcher.unsold(a.item);
    }
    return ended.length;
  }
  #run(item, act) {
    const now = this.#clock.now();
    const auction = this.#auctions.get(item);
    if (!auction) return "unknown";
    if (now >= auction.end) return "closed";
    const before = auction.leader;
    const word = act(auction);
    if (word === "ok") {
      if (before !== "-" && before !== auction.leader) this.#watcher.outbid(item, before, auction.price);
      auction.end = Math.max(auction.end, now + this.#extra);
    }
    return word;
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
