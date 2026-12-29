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
  constructor(from, to) {
    super(); // TODO: messages wait from minute from to minute to
  }

  releaseAt(now) {
    return now;
  }
}

class DailyDigest extends Rule {
  constructor(at) {
    super(); // new: messages wait for minute at
  }

  releaseAt(now) {
    return now;
  }
}

class Notifier {
  constructor(sender) {
    this.sender = sender;
    this.topics = new Map(); // user -> the topics followed
  }

  follow(user, topic) {
    if (!this.topics.has(user)) this.topics.set(user, new Set());
    if (this.topics.get(user).has(topic)) return false;
    this.topics.get(user).add(topic);
    return true;
  }

  unfollow(user, topic) {
    if (!this.topics.has(user)) return false;
    return this.topics.get(user).delete(topic);
  }

  publish(now, topic, text, urgent) {
    for (const [user, topics] of this.topics) {
      if (topics.has(topic)) {
        this.sender.send(user, [text]);
      }
    }
  }

  addRule(user, rule) {} // new
  tick(now) {} // new
  waiting(user) {
    return 0; // new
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
