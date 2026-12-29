class Wire {
  post(to, text) {
    throw new Error("the program writes post");
  }
}

class Channel {
  deliver(level, text) {
    throw new Error("write deliver in your class");
  }
}

class SmsChannel extends Channel {
  #wire;
  #phone;
  #most;
  constructor(wire, phone, most) {
    super();
    this.#wire = wire;
    this.#phone = phone;
    this.#most = most;
  }
  deliver(level, text) {
    this.#wire.post(this.#phone, text.slice(0, this.#most));
    return true;
  }
}

class MailChannel extends Channel {
  #wire;
  #address;
  #tag;
  constructor(wire, address, tag) {
    super();
    this.#wire = wire;
    this.#address = address;
    this.#tag = tag;
  }
  deliver(level, text) {
    this.#wire.post(this.#address, `[${this.#tag}] ${text}`);
    return true;
  }
}

class PagerChannel extends Channel {
  #wire;
  #number;
  #least;
  constructor(wire, number, least) {
    super();
    this.#wire = wire;
    this.#number = number;
    this.#least = least;
  }
  deliver(level, text) {
    if (level < this.#least) return false;
    this.#wire.post(this.#number, `L${level} ${text}`);
    return true;
  }
}

class AlertRouter {
  #channels = new Map(); // a Map keeps the order of adding
  attach(name, channel) {
    if (this.#channels.has(name)) return false;
    this.#channels.set(name, channel);
    return true;
  }
  detach(name) {
    return this.#channels.delete(name);
  }
  send(level, text) {
    const took = [];
    for (const [name, channel] of this.#channels) {
      if (channel.deliver(level, text)) took.push(name);
    }
    return took;
  }
}

// ---- The program around your classes. ----
const out = [];

class PrintedWire extends Wire {
  post(to, text) {
    out.push(`${to}: "${text}"`);
  }
}

class DigestChannel extends Channel {
  constructor(wire, to, size) {
    super();
    this.wire = wire;
    this.to = to;
    this.size = size;
    this.seen = 0;
  }
  deliver(level, text) {
    this.seen++;
    if (this.seen % this.size !== 0) return false;
    this.wire.post(this.to, `${this.seen} alerts`);
    return true;
  }
}

const kinds = { sms: SmsChannel, mail: MailChannel, pager: PagerChannel, digest: DigestChannel };
const wire = new PrintedWire();
const router = new AlertRouter();
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
for (const row of rows.slice(1)) {
  const [kind, first, ...rest] = row.trim().split(" ");
  if (kind === "alert") out.push("took " + (router.send(Number(first), rest.join(" ")).join(" ") || "-"));
  else if (kind === "drop") out.push(router.detach(first) ? "ok" : "unknown");
  else {
    const channel = new kinds[kind](wire, rest[0], kind === "mail" ? rest[1] : Number(rest[1]));
    out.push(router.attach(first, channel) ? "ok" : "taken");
  }
}
console.log(out.join("\n"));
