/** Given: the text after the change { phone, kind, pos, text }. */
function apply(text, change) {
  const { kind, pos } = change;
  if (kind === "ins") return text.slice(0, pos) + change.text + text.slice(pos);
  if (kind === "del") return text.slice(0, pos) + text.slice(pos + 1);
  return text;
}

function transform(a, b) {
  // TODO: a, rewritten for the text in which b is already done
  return a;
}

class Server {
  constructor(text) {
    this.text = text;
  }

  place(seen, change) {
    return change;
  }
}

class Phone {
  constructor(number, text) {
    this.number = number;
    this.text = text;
  }

  local(change) {
  }

  next() {
    return null;
  }

  arrived(change) {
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
