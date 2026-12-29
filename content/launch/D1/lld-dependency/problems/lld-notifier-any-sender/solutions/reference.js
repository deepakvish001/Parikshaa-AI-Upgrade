class Sender {
  send(to, text) {
    throw new Error("write send in your class");
  }
}

class OrderNotifier {
  #sender;
  #followers = new Map();
  #status = new Map();
  #waiting = [];
  constructor(sender) {
    this.#sender = sender;
  }
  follow(order, person) {
    if (!this.#followers.has(order)) this.#followers.set(order, new Set());
    const people = this.#followers.get(order);
    if (people.has(person)) return false;
    people.add(person);
    return true;
  }
  change(order, status) {
    if (this.#status.get(order) === status) return 0;
    this.#status.set(order, status);
    const people = [...(this.#followers.get(order) ?? [])];
    return this.#deliver(people.map((to) => ({ to, text: `${order} is ${status}` })));
  }
  retry() {
    const again = this.#waiting;
    this.#waiting = [];
    return this.#deliver(again);
  }
  waiting() {
    return this.#waiting.length;
  }
  #deliver(messages) {
    let delivered = 0;
    for (const message of messages) {
      if (this.#sender.send(message.to, message.text)) delivered++;
      else this.#waiting.push(message);
    }
    return delivered;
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
