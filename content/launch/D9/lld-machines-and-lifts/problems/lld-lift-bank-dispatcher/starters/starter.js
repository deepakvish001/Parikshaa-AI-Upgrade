class LiftView {
  constructor(id, floor, stops) {
    this.id = id;
    this.floor = floor;
    this.stops = stops;
  }
}

class Dispatcher {
  choose(floor, views) {
    throw new Error("write choose in your class");
  }
}

class NearestLift extends Dispatcher {
  choose(floor, views) {
    return 0; // TODO
  }
}

class LeastBusy extends Dispatcher {
  choose(floor, views) {
    return 0;
  }
}

class LiftBank {
  constructor(count, top, dispatcher) {}
  setDispatcher(dispatcher) {}
  call(floor) {
    return 0;
  }

  tick() {
    return [];
  }

  takeOut(id) {
    return [];
  }

  putBack(id) {
    return false;
  }

  views() {
    return [];
  }
}

// ---- The program around your classes. ----
class Turns extends Dispatcher {
  last = 0;
  choose(floor, views) {
    this.last = (views.find((v) => v.id > this.last) ?? views[0]).id;
    return this.last;
  }
}

class Last extends Dispatcher {
  choose(floor, views) {
    const id = views[views.length - 1].id;
    for (const v of views) v.stops.length = 0;
    views.length = 0;
    return id;
  }
}

class Fixed extends Dispatcher {
  constructor(id) {
    super();
    this.id = id;
  }

  choose(floor, views) {
    return this.id;
  }
}

const rules = { nearest: NearestLift, busy: LeastBusy, turns: Turns, last: Last, fixed: Fixed };
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let bank = null;
for (const row of rows.slice(1)) {
  const [name, x, y] = row.trim().split(" ");
  const a = Number(x);
  if (name === "bank") bank = new LiftBank(a, Number(y), new NearestLift());
  else if (name === "rule") bank.setDispatcher(new rules[x](Number(y)));
  else if (name === "call") out.push(bank.call(a));
  else if (name === "tick") {
    const done = [];
    for (let k = a; k > 0; k--) done.push(...bank.tick());
    out.push(done.join(" ") || "-");
  } else if (name === "out") out.push(bank.takeOut(a).join(" ") || "-");
  else if (name === "back") out.push(bank.putBack(a) ? "yes" : "no");
  else {
    const views = bank.views();
    out.push(views.map((v) => `${v.id}@${v.floor}:${v.stops.join(",") || "-"}`).join(" ") || "-");
    for (const v of views) v.stops.length = 0;
    views.length = 0;
  }
}

console.log(out.join("\n"));
