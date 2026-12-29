class Message {
  constructor(id, text) {
    this.id = id;
    this.text = text;
    Object.freeze(this);
  }
}

class RetryRule {
  waitAfter(tries) {
    throw new Error("write waitAfter in your class");
  }
}

class DeadBox {
  take(topic, group, message) {
    throw new Error("write take in your class");
  }
}

// What one group still has to do in one topic.
class Line {
  #waiting = new Map();
  #out = new Map();
  add(message) {
    this.#waiting.set(message.id, { message, tries: 0, readyAt: 0 });
  }
  next(now) {
    let best = null;
    for (const entry of this.#waiting.values()) {
      if (entry.readyAt <= now && (!best || entry.message.id < best.message.id)) best = entry;
    }
    if (!best) return null;
    this.#waiting.delete(best.message.id);
    best.tries++;
    this.#out.set(best.message.id, best);
    return best.message;
  }
  takeBack(id) {
    const entry = this.#out.get(id);
    this.#out.delete(id);
    return entry;
  }
  waitUntil(entry, time) {
    entry.readyAt = time;
    this.#waiting.set(entry.message.id, entry);
  }
  size() {
    return this.#waiting.size + this.#out.size;
  }
}

class Broker {
  #maxTries;
  #retryRule;
  #deadBox;
  #topics = new Map();
  #lastId = 0;
  constructor(maxTries, retryRule, deadBox) {
    this.#maxTries = maxTries;
    this.#retryRule = retryRule;
    this.#deadBox = deadBox;
  }
  #line(topic, group) {
    return this.#topics.get(topic)?.get(group) ?? new Line();
  }
  subscribe(topic, group) {
    if (!this.#topics.has(topic)) this.#topics.set(topic, new Map());
    const lines = this.#topics.get(topic);
    if (lines.has(group)) return false;
    lines.set(group, new Line());
    return true;
  }
  publish(topic, text) {
    const message = new Message(++this.#lastId, text);
    for (const line of this.#topics.get(topic)?.values() ?? []) line.add(message);
    return message.id;
  }
  poll(topic, group, now) {
    return this.#line(topic, group).next(now);
  }
  ack(topic, group, id) {
    return this.#line(topic, group).takeBack(id) !== undefined;
  }
  fail(topic, group, id, now) {
    const line = this.#line(topic, group);
    const entry = line.takeBack(id);
    if (!entry) return false;
    if (entry.tries >= this.#maxTries) this.#deadBox.take(topic, group, entry.message);
    else line.waitUntil(entry, now + this.#retryRule.waitAfter(entry.tries));
    return true;
  }
  pending(topic, group) {
    return this.#line(topic, group).size();
  }
}

// ---- The program around your class. ----
class SameWait extends RetryRule {
  constructor(seconds) {
    super();
    this.seconds = seconds;
  }
  waitAfter(tries) {
    return this.seconds;
  }
}

class DoubleWait extends SameWait {
  waitAfter(tries) {
    return this.seconds * 2 ** (tries - 1);
  }
}

const out = [];

class PrintingBox extends DeadBox {
  take(topic, group, message) {
    out.push(`dead ${topic} ${group} ${message.id} ${message.text}`);
  }
}

const word = (ok) => (ok ? "yes" : "no");
let broker = null;
for (const row of require("fs").readFileSync(0, "utf8").trim().split("\n").slice(1)) {
  const [name, a, b, c, d] = row.trim().split(" ");
  if (name === "new") {
    const rule = b === "same" ? new SameWait(Number(c)) : new DoubleWait(Number(c));
    broker = new Broker(Number(a), rule, new PrintingBox());
  } else if (name === "sub") out.push(word(broker.subscribe(a, b)));
  else if (name === "pub") out.push(broker.publish(a, b));
  else if (name === "ack") out.push(word(broker.ack(a, b, Number(c))));
  else if (name === "fail") {
    const ok = broker.fail(a, b, Number(c), Number(d));
    out.push(word(ok));
  } else if (name === "poll") {
    const message = broker.poll(a, b, Number(c));
    out.push(message ? `${message.id} ${message.text}` : "-");
  } else out.push(broker.pending(a, b));
}
console.log(out.join("\n"));
