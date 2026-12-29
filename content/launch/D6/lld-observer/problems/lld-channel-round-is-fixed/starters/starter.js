class Listener {
  hear(message) {
    throw new Error("write hear in your class");
  }
}

class Channel {
  join(listener) {
    return false; // TODO
  }

  leave(listener) {
    return false;
  }

  size() {
    return 0;
  }

  say(message) {}
}

class OnceListener extends Listener {
  constructor(channel, inner) {
    super();
  }

  hear(message) {}
}

// ---- The program around your classes. ----
class Actor extends Listener {
  acts = new Map();
  constructor(name, channel, people, log) {
    super();
    Object.assign(this, { name, channel, people, log });
  }

  act(message, verb, word) {
    if (!this.acts.has(message)) this.acts.set(message, []);
    this.acts.get(message).push([verb, word]);
  }

  hear(message) {
    this.log.push(`${this.name}:${message}`);
    const mine = this.acts.get(message) ?? [];
    this.acts.delete(message);
    for (const [verb, word] of mine) {
      if (verb === "say") this.channel.say(word);
      else if (verb === "join") this.channel.join(this.people.get(word));
      else this.channel.leave(this.people.get(word));
    }
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const channel = new Channel();
const people = new Map();
const log = [];
for (const row of rows.slice(1)) {
  const [command, word, ...a] = row.trim().split(" ");
  if (command === "actor") people.set(word, new Actor(word, channel, people, log));
  else if (command === "once") people.set(word, new OnceListener(channel, people.get(a[0])));
  else if (command === "act") people.get(word).act(...a);
  else if (command === "join") out.push(channel.join(people.get(word)) ? "yes" : "no");
  else if (command === "leave") out.push(channel.leave(people.get(word)) ? "yes" : "no");
  else if (command === "size") out.push(channel.size());
  else {
    log.length = 0;
    channel.say(word);
    out.push(log.join(" ") || "-");
  }
}

console.log(out.join("\n"));
