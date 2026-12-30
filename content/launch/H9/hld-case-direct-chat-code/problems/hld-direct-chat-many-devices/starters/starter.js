class Chat {
  constructor(devices, batch) {
    // TODO: the messages, and what each device has said
  }

  send(device, key, text) {
    return 0;
  }

  sync(device, saved) {
    return [];
  }

  read(device, upto) {
  }

  mark(number) {
    return "sent";
  }

  unread(person) {
    return 0;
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
