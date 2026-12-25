const lines = require("fs").readFileSync(0, "utf8").split("\n");

function debounce(fn, wait, clock) {
  let timer = null;
  let last;
  function ring() {
    timer = null;
    fn(last);
  }
  function bell(name) {
    last = name;
    if (timer !== null) clock.clearTimeout(timer);
    timer = clock.setTimeout(ring, wait);
  }
  bell.cancel = function () {
    if (timer !== null) clock.clearTimeout(timer);
    timer = null;
  };
  bell.flush = function () {
    if (timer !== null) {
      clock.clearTimeout(timer);
      ring();
    }
  };
  return bell;
}

const [m, q] = lines[0].split(" ").map(Number);
const waits = lines[1].split(" ").map(Number);
const out = [];
let batch = [];
let time = 0;
let lastId = 0;
const timers = new Map();
const clock = {
  now: () => time,
  setTimeout(f, ms) {
    timers.set(++lastId, { due: time + ms, f });
    return lastId;
  },
  clearTimeout(id) {
    timers.delete(id);
  },
};
function writeBatch() {
  batch.sort((a, b) => a.k - b.k);
  for (const r of batch) out.push(r.text);
  batch = [];
}
function advance(limit) {
  for (;;) {
    let due = Infinity;
    for (const t of timers.values()) due = Math.min(due, t.due);
    if (due === Infinity || due > limit) break;
    time = due;
    for (const [id, t] of [...timers]) {
      if (t.due === due && timers.delete(id)) t.f();
    }
    writeBatch();
  }
  if (limit !== Infinity) time = limit;
}
const bells = waits.map((wait, i) =>
  debounce((name) => batch.push({ k: i + 1, text: `${clock.now()} ${i + 1} ${name}` }), wait, clock)
);
for (let i = 0; i < q; i++) {
  const [t, op, k, name] = lines[2 + i].split(" ");
  advance(Number(t));
  const bell = bells[Number(k) - 1];
  if (op === "press") bell(name);
  else if (op === "cancel") bell.cancel();
  else bell.flush();
  writeBatch();
}
advance(Infinity);
out.push(String(out.length));
console.log(out.join("\n"));
