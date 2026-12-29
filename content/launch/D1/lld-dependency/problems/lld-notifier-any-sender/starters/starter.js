class Sender {
  send(to, text) {
    throw new Error("write send in your class");
  }
}

class OrderNotifier {
  constructor(sender) {} // TODO
  follow(order, person) {
    return false;
  }

  change(order, status) {
    return 0;
  }

  retry() {
    return 0;
  }

  waiting() {
    return 0;
  }
}

// ---- The program around your classes. ----
class FakeSender extends Sender {
  calls = [];
  off = new Set();
  send(to, text) {
    this.calls.push(`${to}: ${text}`);
    return !this.off.has(to);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const fake = new FakeSender();
const notifier = new OrderNotifier(fake);
for (const row of rows.slice(1)) {
  const [name, a, b] = row.trim().split(" ");
  if (name === "off") fake.off.add(a);
  else if (name === "on") fake.off.delete(a);
  else if (name === "follow") out.push(notifier.follow(a, b) ? "yes" : "no");
  else if (name === "change") out.push(notifier.change(a, b));
  else if (name === "log") {
    out.push(fake.calls.join(", ") || "-");
    fake.calls = [];
  } else out.push(name === "retry" ? notifier.retry() : notifier.waiting());
}

console.log(out.join("\n"));
