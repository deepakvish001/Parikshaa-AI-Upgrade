class Sender {
  send(user, texts) {
    throw new Error("write send in your class");
  }
}

class Rule {
  releaseAt(now) {
    throw new Error("write releaseAt in your class");
  }
}

class QuietHours extends Rule {
  #from;
  #length;
  constructor(from, to) {
    super();
    this.#from = from;
    this.#length = (to - from + 1440) % 1440;
  }
  releaseAt(now) {
    const into = ((now % 1440) - this.#from + 1440) % 1440;
    return into < this.#length ? now + this.#length - into : now;
  }
}

class DailyDigest extends Rule {
  #at;
  constructor(at) {
    super();
    this.#at = at;
  }
  releaseAt(now) {
    return now + ((this.#at - (now % 1440) + 1440) % 1440);
  }
}

class Person {
  topics = new Set();
  rules = [];
  waiting = []; // { minute, text }
  release(now) {
    return this.rules.reduce((minute, rule) => rule.releaseAt(minute), now);
  }
}

class Notifier {
  #sender;
  #people = new Map();
  constructor(sender) {
    this.#sender = sender;
  }
  #person(user) {
    if (!this.#people.has(user)) this.#people.set(user, new Person());
    return this.#people.get(user);
  }
  follow(user, topic) {
    const { topics } = this.#person(user);
    if (topics.has(topic)) return false;
    topics.add(topic);
    return true;
  }
  unfollow(user, topic) {
    return this.#people.has(user) && this.#people.get(user).topics.delete(topic);
  }
  addRule(user, rule) {
    this.#person(user).rules.push(rule);
  }
  publish(now, topic, text, urgent) {
    for (const p of this.#people.values()) {
      if (p.topics.has(topic)) p.waiting.push({ minute: urgent ? now : p.release(now), text });
    }
    this.tick(now);
  }
  tick(now) {
    for (const [user, p] of this.#people) {
      const ready = p.waiting.filter((w) => w.minute <= now).map((w) => w.text);
      if (ready.length === 0) continue;
      p.waiting = p.waiting.filter((w) => w.minute > now);
      this.#sender.send(user, ready);
    }
  }
  waiting(user) {
    return this.#people.has(user) ? this.#people.get(user).waiting.length : 0;
  }
}

// ---- The program around your classes. ----
class EverySlot extends Rule {
  constructor(step) {
    super();
    this.step = step;
  }
  releaseAt(now) {
    return Math.ceil(now / this.step) * this.step;
  }
}

class Record extends Sender {
  calls = [];
  send(user, texts) {
    this.calls.push(user + ":" + texts.join(","));
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const record = new Record();
const notifier = new Notifier(record);
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "follow" || name === "unfollow") out.push(notifier[name](a[0], a[1]) ? "yes" : "no");
  else if (name === "quiet") notifier.addRule(a[0], new QuietHours(Number(a[1]), Number(a[2])));
  else if (name === "digest") notifier.addRule(a[0], new DailyDigest(Number(a[1])));
  else if (name === "every") notifier.addRule(a[0], new EverySlot(Number(a[1])));
  else if (name === "waiting") out.push(notifier.waiting(a[0]));
  else {
    if (name === "tick") notifier.tick(Number(a[0]));
    else notifier.publish(Number(a[0]), a[1], a[2], name === "urgent");
    out.push(record.calls.join(" ") || "-");
    record.calls = [];
  }
}
console.log(out.join("\n"));
