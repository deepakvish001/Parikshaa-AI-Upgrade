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

class OldRouter {
  constructor(wire) {
    this.wire = wire;
    this.phone = this.address = this.pager = null;
  }

  setSms(phone, most) {
    this.phone = phone;
    this.smsMost = most;
  }

  setMail(address, tag) {
    this.address = address;
    this.mailTag = tag;
  }

  setPager(number, least) {
    this.pager = number;
    this.pagerLeast = least;
  }

  send(level, text) {
    const took = [];
    if (this.phone !== null) {
      this.wire.post(this.phone, text.slice(0, this.smsMost));
      took.push("sms");
    }

    if (this.address !== null) {
      this.wire.post(this.address, `[${this.mailTag}] ${text}`);
      took.push("mail");
    }

    if (this.pager !== null && level >= this.pagerLeast) {
      this.wire.post(this.pager, `L${level} ${text}`);
      took.push("pager");
    }

    return took;
  }
}

// TODO: let every channel carry its own settings; then OldRouter can go
class SmsChannel extends Channel {
  constructor(wire, phone, most) {
    super();
  }

  deliver(level, text) {
    return false;
  }
}

class MailChannel extends Channel {
  constructor(wire, address, tag) {
    super();
  }

  deliver(level, text) {
    return false;
  }
}

class PagerChannel extends Channel {
  constructor(wire, number, least) {
    super();
  }

  deliver(level, text) {
    return false;
  }
}

class AlertRouter {
  attach(name, channel) {
    return false;
  }

  detach(name) {
    return false;
  }

  send(level, text) {
    return [];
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
