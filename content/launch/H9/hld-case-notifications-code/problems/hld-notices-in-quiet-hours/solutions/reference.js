class Desk {
  constructor(cap, life, send) {
    Object.assign(this, { cap, life, send });
    this.choices = new Map();
    this.seen = new Set();
    this.waiting = { otp: [], offer: [] };
    this.had = new Map(); // "user day" -> offers delivered
  }

  choose(user, on, start, end) {
    this.choices.set(user, { on, start, end });
  }

  take(now, id, user, kind) {
    if (this.seen.has(id)) return false;
    this.seen.add(id);
    this.waiting[kind].push({ id, user, kind, taken: now });
    return true;
  }

  run(now, room) {
    const dropped = [];
    for (const kind of ["otp", "offer"]) {
      // The messages that wait stay in their order.
      this.waiting[kind] = this.waiting[kind].filter((message) => {
        const { id, user } = message;
        const verdict = room > 0 ? this.check(message, now) : "wait";
        if (verdict === "wait") return true;
        if (verdict !== "go") {
          dropped.push({ id, reason: verdict });
          return false;
        }
        if (!this.deliver(id)) return true;
        room -= 1;
        if (kind === "offer") this.had.set(this.today(user, now), this.offersToday(user, now) + 1);
        return false;
      });
    }
    return dropped;
  }

  today(user, now) {
    return `${user} ${Math.floor(now / 1440)}`;
  }

  offersToday(user, now) {
    return this.had.get(this.today(user, now)) ?? 0;
  }

  /** "go", "wait", or the reason to drop the message. */
  check({ user, kind, taken }, now) {
    if (kind === "otp") return now - taken > this.life ? "late" : "go";
    const { on, start, end } = this.choices.get(user) ?? { on: true, start: 0, end: 0 };
    if (!on) return "off";
    const minute = now % 1440;
    const quiet = start <= end ? start <= minute && minute < end : minute >= start || minute < end;
    return quiet || this.offersToday(user, now) >= this.cap ? "wait" : "go";
  }

  deliver(id) {
    return this.send("A", id) || this.send("B", id);
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [cap, life] = lines[1].split(" ").map(Number);
  const broken = new Set();
  const out = [];
  const desk = new Desk(cap, life, (provider, id) => {
    if (broken.has(provider)) return false;
    out.push(`${id} sent ${provider}`);
    return true;
  });
  for (const line of lines.slice(2)) {
    const [word, ...rest] = line.split(" ");
    if (word === "choose") {
      const [user, on, start, end] = rest;
      desk.choose(user, on === "on", Number(start), Number(end));
    } else if (word === "take") {
      const [now, id, user, kind] = rest;
      out.push(id + (desk.take(Number(now), id, user, kind) ? " queued" : " repeat"));
    } else if (word === "run") {
      out.push(`run ${rest[0]}`);
      for (const { id, reason } of desk.run(Number(rest[0]), Number(rest[1]))) out.push(`${id} dropped ${reason}`);
    } else if (word === "down") {
      broken.add(rest[0]);
    } else {
      broken.delete(rest[0]);
    }
  }
  console.log(out.join("\n"));
}

main();
