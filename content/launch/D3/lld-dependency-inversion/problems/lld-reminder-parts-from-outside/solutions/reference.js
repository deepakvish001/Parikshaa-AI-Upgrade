class Clock {
  now() {
    throw new Error("write now in your class");
  }
}

class Sender {
  send(who, text) {
    throw new Error("write send in your class");
  }
}

class Reminder {
  constructor(id, due, who, text) {
    this.id = id;
    this.due = due;
    this.who = who;
    this.text = text;
  }
}

class ReminderStore {
  add(due, who, text) {
    throw new Error("write add in your class");
  }
  waiting() {
    throw new Error("write waiting in your class");
  }
  remove(id) {
    throw new Error("write remove in your class");
  }
}

class ReminderService {
  #clock;
  #sender;
  #store;
  constructor(clock, sender, store) {
    this.#clock = clock;
    this.#sender = sender;
    this.#store = store;
  }
  remind(who, minutes, text) {
    return this.#store.add(this.#clock.now() + minutes, who, text);
  }
  cancel(id) {
    return this.#store.remove(id);
  }
  tick() {
    const now = this.#clock.now();
    const due = this.#store.waiting().filter((r) => r.due <= now);
    due.sort((a, b) => a.due - b.due || a.id - b.id);
    let arrived = 0;
    for (const r of due) {
      if (this.#sender.send(r.who, r.text)) {
        this.#store.remove(r.id);
        arrived++;
      }
    }
    return arrived;
  }
}

// ---- The program around your class. ----
const out = [];

class HandClock extends Clock {
  minute = 0;
  now() {
    return this.minute;
  }
}

class Phones extends Sender {
  off = new Set();
  slow = 0;
  constructor(clock) {
    super();
    this.clock = clock;
  }
  send(who, text) {
    this.clock.minute += this.slow;
    const ok = !this.off.has(who);
    out.push(`${who} ${text} ${ok ? "ok" : "failed"}`);
    return ok;
  }
}

class ListStore extends ReminderStore {
  kept = new Map();
  last = 0;
  add(due, who, text) {
    this.last++;
    this.kept.set(this.last, new Reminder(this.last, due, who, text));
    return this.last;
  }
  waiting() {
    return [...this.kept.values()];
  }
  remove(id) {
    return this.kept.delete(id);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const clock = new HandClock();
const phones = new Phones(clock);
const store = new ListStore();
let service = new ReminderService(clock, phones, store);
for (const row of rows.slice(1)) {
  const [name, a, b, c] = row.trim().split(" ");
  if (name === "wait") clock.minute += Number(a);
  else if (name === "remind") out.push(service.remind(a, Number(b), c));
  else if (name === "cancel") out.push(service.cancel(Number(a)) ? "yes" : "no");
  else if (name === "tick") {
    const arrived = service.tick();
    out.push(arrived);
  } else if (name === "off") phones.off.add(a);
  else if (name === "on") phones.off.delete(a);
  else if (name === "slow") phones.slow = Number(a);
  else service = new ReminderService(clock, phones, store);
}
console.log(out.join("\n"));
