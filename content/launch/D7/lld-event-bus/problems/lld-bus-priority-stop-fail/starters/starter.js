class Handler {
  handle(event) {
    throw new Error("write handle in your class");
  }
}

class Report {
  constructor(called, failed, stopped) {
    this.called = called;
    this.failed = failed;
    this.stopped = stopped;
  }
}

class EventBus {
  // TODO
  subscribe(handler, priority) {
    return 0;
  }

  cancel(id) {
    return false;
  }

  publish(event) {
    return new Report(0, 0, false);
  }

  failures() {
    return [];
  }
}

// ---- The program around your classes. ----
const out = [];

class Log extends Handler {
  constructor(name, word) {
    super();
    this.name = name;
    this.word = word;
  }

  handle(event) {
    out.push(this.name);
    return false;
  }
}

class Stop extends Log {
  handle(event) {
    super.handle(event);
    return event === this.word;
  }
}

class Break extends Log {
  handle(event) {
    super.handle(event);
    if (event === this.word) throw new TypeError("broken");
    return false;
  }
}

const kinds = { log: Log, stop: Stop, break: Break };
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
let bus = new EventBus();
let handler = null;
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "new") bus = new EventBus();
  else if (kinds[name]) {
    handler = new kinds[name](a[0], a[2]);
    out.push(bus.subscribe(handler, Number(a[1])));
  } else if (name === "again") out.push(bus.subscribe(handler, Number(a[0])));
  else if (name === "cancel") out.push(bus.cancel(Number(a[0])) ? "ok" : "no");
  else if (name === "emit") {
    const r = bus.publish(a[0]);
    out.push(`${r.called} ${r.failed} ${r.stopped ? "yes" : "no"}`);
  } else {
    const got = bus.failures();
    out.push(got.join(" ") || "-");
    got.length = 0;
  }
}

console.log(out.join("\n"));
