class Wire {
  put(line) {
    out.push(line);
  }
}

class Channel {
  send(to, text) {
    throw new Error("write send in your class");
  }
}

class Message {
  send(to, text) {
    throw new Error("write send in your class");
  }
  waiting(to) {
    return 0;
  }
}

const PART = 16;

class SmsChannel extends Channel {
  #wire;
  constructor(wire) {
    super();
    this.#wire = wire;
  }
  send(to, text) {
    for (let i = 0; i < text.length; i += PART) this.#wire.put(`sms ${to} [${text.slice(i, i + PART)}]`);
    return true;
  }
}

class MailChannel extends Channel {
  #wire;
  constructor(wire) {
    super();
    this.#wire = wire;
  }
  send(to, text) {
    this.#wire.put(`mail ${to} ${text.length} [${text}]`);
    return true;
  }
}

class PlainMessage extends Message {
  #channel;
  constructor(channel) {
    super();
    this.#channel = channel;
  }
  send(to, text) {
    return this.#channel.send(to, text);
  }
}

class UrgentMessage extends Message {
  #channel;
  #tries;
  constructor(channel, tries) {
    super();
    this.#channel = channel;
    this.#tries = tries;
  }
  send(to, text) {
    for (let i = 0; i < this.#tries; i++) {
      if (this.#channel.send(to, "URGENT " + text)) return true;
    }
    return false;
  }
}

class DigestMessage extends Message {
  #channel;
  #size;
  #texts = new Map();
  constructor(channel, size) {
    super();
    this.#channel = channel;
    this.#size = size;
  }
  send(to, text) {
    const mine = [...(this.#texts.get(to) ?? []), text];
    this.#texts.set(to, mine);
    if (mine.length < this.#size) return true;
    const sent = this.#channel.send(to, mine.join(" / "));
    if (sent) this.#texts.delete(to);
    return sent;
  }
  waiting(to) {
    return (this.#texts.get(to) ?? []).length;
  }
}

// ---- The program around your classes. ----
class RadioChannel extends Channel {
  constructor(wire) {
    super();
    this.wire = wire;
    this.calls = 0;
  }
  send(to, text) {
    this.calls += 1;
    const good = this.calls % 3 !== 0;
    this.wire.put(good ? `radio ${to} [${text}]` : `radio lost ${to}`);
    return good;
  }
}

const lines = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const wire = new Wire();
const kinds = { sms: SmsChannel, mail: MailChannel, radio: RadioChannel };
const channels = new Map();
const messages = new Map();
for (const line of lines.slice(1)) {
  const [name, key, a, ...rest] = line.trim().split(" ");
  if (name === "channel") channels.set(key, new kinds[a](wire));
  else if (name === "plain") messages.set(key, new PlainMessage(channels.get(a)));
  else if (name === "urgent") messages.set(key, new UrgentMessage(channels.get(a), Number(rest[0])));
  else if (name === "digest") messages.set(key, new DigestMessage(channels.get(a), Number(rest[0])));
  else if (name === "send") {
    const sent = messages.get(key).send(a, rest.join(" "));
    out.push(sent ? "yes" : "no");
  } else out.push(messages.get(key).waiting(a));
}
console.log(out.join("\n"));
