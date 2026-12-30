class Chat {
  constructor(devices, batch) {
    this.batch = batch;
    this.devices = new Map(); // device -> { person, saved, seen }
    for (const [person, own] of devices) for (const device of own) this.devices.set(device, { person, saved: 0, seen: 0 });
    this.log = []; // { sender, text }; message n is at n - 1
    this.numbers = new Map(); // "device key" -> number
  }

  send(device, key, text) {
    const press = `${device} ${key}`;
    if (!this.numbers.has(press)) this.numbers.set(press, this.log.push({ sender: this.devices.get(device).person, text }));
    return this.numbers.get(press);
  }

  sync(device, saved) {
    const own = this.devices.get(device);
    own.saved = Math.max(own.saved, saved);
    return this.log.slice(saved, saved + this.batch).map(({ text }, i) => ({ number: saved + i + 1, text }));
  }

  read(device, upto) {
    const own = this.devices.get(device);
    own.seen = Math.max(own.seen, upto);
    own.saved = Math.max(own.saved, upto);
  }

  mark(number) {
    const { sender } = this.log[number - 1];
    const theirs = [...this.devices.values()].filter(({ person }) => person !== sender);
    if (theirs.some(({ seen }) => seen >= number)) return "read";
    return theirs.some(({ saved }) => saved >= number) ? "delivered" : "sent";
  }

  unread(person) {
    const own = [...this.devices.values()].filter((device) => device.person === person);
    const upto = Math.max(...own.map(({ seen }) => seen));
    return this.log.slice(upto).filter(({ sender }) => sender !== person).length;
  }
}

// ---- The program around your class. ----
function main() {
  const [, batch, ...lines] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const devices = new Map();
  for (const line of lines.slice(0, 2)) {
    const [name, ...own] = line.trim().split(" ");
    devices.set(name, own);
  }
  const chat = new Chat(devices, Number(batch));
  const out = [];
  for (const line of lines.slice(2)) {
    const [word, who, ...rest] = line.split(" ");
    if (word === "send") {
      out.push(`${who} ${chat.send(who, rest[0], rest[1])}`);
    } else if (word === "sync") {
      const got = chat.sync(who, Number(rest[0])).map(({ number, text }) => `${number}=${text}`);
      out.push(`${who}: ${got.join(" ") || "-"}`);
    } else if (word === "read") {
      chat.read(who, Number(rest[0]));
    } else if (word === "mark") {
      out.push(`${who} ${chat.mark(Number(who))}`);
    } else {
      out.push(`${who} ${chat.unread(who)}`);
    }
  }
  console.log(out.join("\n"));
}

main();
