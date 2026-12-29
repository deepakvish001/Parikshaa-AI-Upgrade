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

class Broker {
  constructor(maxTries, retryRule, deadBox) {} // TODO
  subscribe(topic, group) {
    return false;
  }

  publish(topic, text) {
    return 0;
  }

  poll(topic, group, now) {
    return null;
  }

  ack(topic, group, id) {
    return false;
  }

  fail(topic, group, id, now) {
    return false;
  }

  pending(topic, group) {
    return 0;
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
