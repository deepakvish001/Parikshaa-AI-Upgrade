function throttle(fn, wait, clock) {
  let timer = null;
  let waiting = null;
  const open = () => {
    timer = clock.setTimeout(close, wait);
  };
  const run = () => {
    const { self, args } = waiting;
    waiting = null;
    open();
    fn.apply(self, args);
  };
  const close = () => {
    timer = null;
    if (waiting === null) return;
    const { self, args } = waiting;
    waiting = null;
    fn.apply(self, args);
  };
  function gate(...args) {
    if (timer === null) {
      open();
      fn.apply(this, args);
    } else waiting = { self: this, args };
  }
  gate.flush = () => {
    if (waiting === null) return;
    clock.clearTimeout(timer);
    run();
  };
  gate.cancel = () => {
    if (timer !== null) clock.clearTimeout(timer);
    timer = null;
    waiting = null;
  };
  return gate;
}

const rows = require("fs").readFileSync(0, "utf8").split("\n");
const [wait, q] = rows[0].split(" ").map(Number);
let time = 0;
let ids = 0;
const timers = new Map();
const clock = {
  now: () => time,
  setTimeout(f, ms) {
    timers.set(++ids, { f, due: time + ms });
    return ids;
  },
  clearTimeout(id) {
    timers.delete(id);
  },
};
function advance(limit) {
  for (;;) {
    let id = null;
    let first = null;
    for (const [k, x] of timers) if (x.due <= limit && (first === null || x.due < first.due)) [id, first] = [k, x];
    if (first === null) return;
    timers.delete(id);
    time = first.due;
    first.f();
  }
}
const out = [];
const gate = throttle(
  function (v) {
    out.push(clock.now() + " " + (this && this.who) + " " + v);
  },
  wait,
  clock,
);
const people = new Map();
for (let i = 1; i <= q; i++) {
  const w = rows[i].split(" ");
  const t = Number(w[0]);
  advance(t);
  time = t;
  if (w[1] === "call") {
    if (!people.has(w[2])) people.set(w[2], { who: w[2], gate });
    people.get(w[2]).gate(Number(w[3]));
  } else if (w[1] === "flush") gate.flush();
  else gate.cancel();
}
advance(Infinity);
console.log(out.join("\n"));
