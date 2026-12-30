class Hedger {
  constructor(port) {
    // TODO: what do you remember of each open question?
    this.port = port;
  }

  ask(name) {
    this.port.send(name, 1);
  }

  ring(name) {
  }

  answer(name, copy, height) {
    this.port.finish(name, height);
  }
}

// ---- The program around your class. ----
/** The network and the clock. An event is [time, line, kind]; kind 0 asks, 1 and 2 answer, 3 rings. */
class Port {
  constructor(delay, rows) {
    Object.assign(this, { rows, time: 0, events: [], stopped: new Map(), log: [] });
    this.line = new Map(rows.map(([name], i) => [name, i]));
    rows.forEach((row, i) => this.events.push([Number(row[1]), i, 0], [Number(row[1]) + delay, i, 3]));
    this.events.sort((a, b) => Port.order(b, a)); // the next event is always the last one
  }

  static order(a, b) {
    return a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
  }

  push(event) {
    let [low, high] = [0, this.events.length];
    while (low < high) {
      const middle = (low + high) >> 1;
      if (Port.order(this.events[middle], event) > 0) low = middle + 1;
      else high = middle;
    }

    this.events.splice(low, 0, event);
  }

  write(...words) {
    this.log.push([this.time, ...words].join(" "));
  }

  send(name, copy) {
    this.write(name, "send", copy);
    const i = this.line.get(name);
    this.push([this.time + Number(this.rows[i][2 * copy]), i, copy]);
  }

  cancel(name, copy) {
    this.write(name, "cancel", copy);
    this.stopped.set(`${name} ${copy}`, this.time);
  }

  finish(name, height) {
    this.write(name, ...(height === null ? ["failed"] : ["done", height]));
  }

  run(hedger) {
    while (this.events.length > 0) {
      const [time, i, kind] = this.events.pop();
      this.time = time;
      const row = this.rows[i];
      if (kind === 0) {
        hedger.ask(row[0]);
      } else if (kind === 3) {
        hedger.ring(row[0]);
      } else if (time <= (this.stopped.get(`${row[0]} ${kind}`) ?? time)) {
        const reply = row[2 * kind + 1];
        hedger.answer(row[0], kind, reply === "bad" ? null : Number(reply));
      }
    }
  }
}

function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const port = new Port(Number(lines[1]), lines.slice(2).map((line) => line.split(" ")));
  port.run(new Hedger(port));
  console.log(port.log.join("\n"));
}

main();
