/** Given: the text after the change { phone, kind, pos, text }. */
function apply(text, change) {
  const { kind, pos } = change;
  if (kind === "ins") return text.slice(0, pos) + change.text + text.slice(pos);
  if (kind === "del") return text.slice(0, pos) + text.slice(pos + 1);
  return text;
}

function transform(a, b) {
  if (a.kind === "none" || b.kind === "none") return a;
  if (b.kind === "ins") {
    const before = b.pos < a.pos || (b.pos === a.pos && (a.kind === "del" || b.phone < a.phone));
    return before ? { ...a, pos: a.pos + b.text.length } : a;
  }
  if (b.pos < a.pos) return { ...a, pos: a.pos - 1 };
  if (b.pos === a.pos && a.kind === "del") return { phone: a.phone, kind: "none", pos: 0, text: "" };
  return a;
}

class Server {
  constructor(text) {
    this.text = text;
    this.placed = [];
  }

  place(seen, change) {
    for (const earlier of this.placed.slice(seen)) change = transform(change, earlier);
    this.placed.push(change);
    this.text = apply(this.text, change);
    return change;
  }
}

class Phone {
  constructor(number, text) {
    this.number = number;
    this.text = text;
    this.waiting = []; // each one fits the server's text plus the ones before it
    this.seen = 0;
    this.sent = false; // the first waiting change is on its way
  }

  local(change) {
    this.text = apply(this.text, change);
    this.waiting.push(change);
  }

  next() {
    if (this.sent || this.waiting.length === 0) return null;
    this.sent = true;
    return { seen: this.seen, change: this.waiting[0] };
  }

  arrived(change) {
    this.seen += 1;
    if (change.phone === this.number) {
      this.waiting.shift();
      this.sent = false;
      return;
    }
    this.waiting = this.waiting.map((mine) => {
      const moved = transform(mine, change);
      change = transform(change, mine);
      return moved;
    });
    this.text = apply(this.text, change);
  }
}

// ---- The program around your code: the teachers and the network. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const q = Number(lines[0]);
  const [count, first] = lines[1].split(" ");
  const start = first === "-" ? "" : first;
  const server = new Server(start);
  const phones = Array.from({ length: Number(count) }, (_, i) => new Phone(i + 1, start));
  const placed = []; // what the server returned, in its order
  const got = phones.map(() => 0); // how many of them each phone has received

  const up = (i) => {
    const message = phones[i].next();
    if (message === null) return false;
    placed.push(server.place(message.seen, message.change));
    return true;
  };
  const down = (i, k) => {
    for (const change of placed.slice(got[i], got[i] + k)) {
      got[i] += 1;
      phones[i].arrived(change);
    }
  };

  const out = [];
  for (const line of lines.slice(2)) {
    const [word, phone, number, text] = line.split(" ");
    const i = Number(phone) - 1;
    const size = phones[i].text.length;
    if (word === "ins") {
      phones[i].local({ phone: i + 1, kind: "ins", pos: Number(number) % (size + 1), text });
    } else if (word === "del") {
      if (size > 0) phones[i].local({ phone: i + 1, kind: "del", pos: Number(number) % size, text: "" });
    } else if (word === "up") {
      out.push(up(i) ? `[${server.text}]` : `phone ${i + 1} sends nothing`);
    } else {
      down(i, Number(number));
      out.push(`[${phones[i].text}]`);
    }
  }
  for (let round = 0; round <= q; round++) { // enough rounds to send and deliver all that is left
    for (let i = 0; i < phones.length; i++) {
      up(i);
      down(i, placed.length);
    }
  }
  out.push("final", ...[server, ...phones].map(({ text }) => `[${text}]`));
  console.log(out.join("\n"));
}

main();
