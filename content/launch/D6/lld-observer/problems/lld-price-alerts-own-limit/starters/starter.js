class PriceWatcher {
  priceChanged(item, price) {
    throw new Error("write priceChanged in your class");
  }
}

class Outbox {
  send(name, item, price) {
    throw new Error("write send in your class");
  }
}

class LimitAlert extends PriceWatcher {
  constructor(name, limit, outbox) {
    super(); // TODO
  }

  priceChanged(item, price) {}
}

class PriceBoard {
  watch(item, watcher) {
    return false;
  }

  unwatch(item, watcher) {
    return false;
  }

  setPrice(item, price) {
    return false;
  }
}

// ---- The program around your classes. ----
class Notes extends Outbox {
  sent = [];
  send(name, item, price) {
    this.sent.push(`${name}:${item}:${price}`);
  }
}

class Echo extends PriceWatcher {
  constructor(name, outbox) {
    super();
    this.name = name;
    this.outbox = outbox;
  }

  priceChanged(item, price) {
    this.outbox.send(this.name, item, price);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const board = new PriceBoard();
const notes = new Notes();
const people = new Map();
for (const row of rows.slice(1)) {
  const [command, a, b] = row.trim().split(" ");
  if (command === "limit") people.set(a, new LimitAlert(a, Number(b), notes));
  else if (command === "echo") people.set(a, new Echo(a, notes));
  else if (command === "watch") out.push(board.watch(b, people.get(a)) ? "yes" : "no");
  else if (command === "unwatch") out.push(board.unwatch(b, people.get(a)) ? "yes" : "no");
  else {
    notes.sent.length = 0;
    const words = board.setPrice(a, Number(b)) ? [] : ["same"];
    out.push([...words, ...notes.sent].join(" ") || "-");
  }
}

console.log(out.join("\n"));
