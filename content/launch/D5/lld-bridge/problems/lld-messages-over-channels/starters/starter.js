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

class SmsChannel extends Channel {
  constructor(wire) {
    super(); // TODO
  }

  send(to, text) {
    return false;
  }
}

class MailChannel extends Channel {
  constructor(wire) {
    super();
  }

  send(to, text) {
    return false;
  }
}

class PlainMessage extends Message {
  constructor(channel) {
    super();
  }

  send(to, text) {
    return false;
  }
}

class UrgentMessage extends Message {
  constructor(channel, tries) {
    super();
  }

  send(to, text) {
    return false;
  }
}

class DigestMessage extends Message {
  constructor(channel, size) {
    super();
  }

  send(to, text) {
    return false;
  }

  waiting(to) {
    return 0;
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
