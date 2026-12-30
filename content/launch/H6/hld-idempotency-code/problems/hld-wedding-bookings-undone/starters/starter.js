class Runner {
  constructor(log, call) {
    this.log = log;
    this.call = call;
  }

  start(wedding, steps) {
    // TODO: what goes to the log, and when?
  }

  resume() {
  }
}

// ---- The program around your class. ----
class Crash extends Error {}

/** The log, the other companies, and the crash that is planned. */
class World {
  constructor() {
    Object.assign(this, { saved: [], steps: new Map(), asked: new Map(), held: new Set(), tookPlace: [], left: 0 });
  }

  action() {
    this.left -= 1;
    if (this.left === 0) throw new Crash();
  }

  append(record) {
    this.saved.push(JSON.stringify(record));
    this.action();
  }

  records() {
    return this.saved.map((text) => JSON.parse(text));
  }

  call(wedding, step, op) {
    const me = `${wedding} ${step}`;
    let { answer, busy } = this.steps.get(me);
    const times = (this.asked.get(`${me} ${op}`) ?? 0) + 1;
    this.asked.set(`${me} ${op}`, times);
    if (times <= busy) answer = "busy";
    else if (op === "undo") answer = "ok";
    if (answer === "ok" && this.held.has(me) !== (op === "do")) {
      if (op === "do") this.held.add(me);
      else this.held.delete(me);
      this.tookPlace.push(`${op}:${step}`);
    }

    this.action();
    return answer;
  }
}

function main() {
  const [, ...lines] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const world = new World();
  const server = () => {
    const made = new Runner(world, (wedding, step, op) => world.call(wedding, step, op));
    made.resume();
    return made;
  };

  let runner = server();
  const out = [];
  for (const line of lines) {
    const [kind, wedding, plan = "-", ...steps] = line.split(" ");
    const crashes = plan === "-" ? [] : plan.split(",").map(Number);
    const names = steps.map((text) => {
      const [name, answer, busy] = text.split(":");
      world.steps.set(`${wedding} ${name}`, { answer, busy: Number(busy) });
      return name;
    });

    world.tookPlace = [];
    let started = kind === "restart";
    for (let over = false; !over; ) {
      world.left = crashes.shift() ?? 0;
      try {
        if (started) {
          runner = server();
        } else {
          started = true;
          runner.start(wedding, names);
        }
        over = true;
      } catch (e) {
        // After a crash the next turn starts the server again.
        if (!(e instanceof Crash)) throw e;
      }
    }

    out.push(`${kind === "book" ? wedding : "restart"} ${world.tookPlace.join(" ") || "-"}`);
  }

  console.log(out.join("\n"));
}

main();
