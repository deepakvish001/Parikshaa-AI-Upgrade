"use strict";
const input = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const word = () => input[pos++];
const num = () => Number(input[pos++]);

async function* untilQuiet(source, ms, clock) {
  let open = true;
  try {
    while (true) {
      let timer;
      const late = new Promise((resolve) => {
        timer = clock.setTimeout(() => resolve(null), ms);
      });
      let step;
      try {
        step = await Promise.race([source.next(), late]);
      } catch (error) {
        open = false;
        throw error;
      } finally {
        clock.clearTimeout(timer);
      }
      if (step === null) {
        source.return();
        return;
      }
      if (step.done) {
        open = false;
        return;
      }
      yield step.value;
    }
  } finally {
    open = false;
  }
}

// The driver's own clock: nothing here waits for real time.
let now = 0;
let order = 0;
const heap = [];
const before = (a, b) => a.at - b.at || a.rank - b.rank || a.id - b.id;
function push(at, rank, run) {
  const item = { at, rank, id: ++order, run, dead: false };
  heap.push(item);
  let i = heap.length - 1;
  while (i > 0 && before(heap[i], heap[(i - 1) >> 1]) < 0) {
    const up = (i - 1) >> 1;
    [heap[i], heap[up]] = [heap[up], heap[i]];
    i = up;
  }
  return item;
}
function pop() {
  const top = heap[0];
  const last = heap.pop();
  if (heap.length > 0) {
    heap[0] = last;
    let i = 0;
    while (true) {
      let small = i;
      for (const child of [2 * i + 1, 2 * i + 2]) if (child < heap.length && before(heap[child], heap[small]) < 0) small = child;
      if (small === i) break;
      [heap[i], heap[small]] = [heap[small], heap[i]];
      i = small;
    }
  }
  return top;
}

const q = num();
const ms = num();
const streams = [];
for (let s = 0; s < q; s++) {
  const k = num();
  const stop = num();
  const events = [];
  for (let i = 0; i < k; i++) events.push({ how: "val", d: num(), v: num(), c: num() });
  events.push({ how: word(), d: num() });
  streams.push({ stop, events, got: [], end: null, returns: 0, left: 0, asks: 0, mine: new Map() });
}

async function read(stream) {
  let hold = 0;
  const source = {
    next() {
      const e = stream.events[stream.asks++] || { how: "end", d: 0 };
      return new Promise((resolve, reject) => {
        if (e.how === "hang") return;
        push(now + e.d, 0, () => {
          if (e.how === "err") reject(new Error("broken"));
          else if (e.how === "end") resolve({ done: true });
          else {
            hold = e.c;
            resolve({ done: false, value: e.v });
          }
        });
      });
    },
    return() {
      stream.returns++;
      return Promise.resolve({ done: true });
    },
  };
  const clock = {
    setTimeout(run, delay) {
      const id = order + 1;
      stream.mine.set(id, push(now + delay, 1, () => {
        stream.mine.delete(id);
        run();
      }));
      return id;
    },
    clearTimeout(id) {
      const item = stream.mine.get(id);
      if (item) item.dead = true;
      stream.mine.delete(id);
    },
  };
  const check = () => {
    stream.left = Math.max(stream.left, stream.mine.size);
  };
  let how = "done";
  try {
    for await (const value of untilQuiet(source, ms, clock)) {
      check();
      stream.got.push(value + "@" + now);
      if (stream.got.length > 30) break;
      if (stream.got.length === stream.stop) {
        how = "left";
        break;
      }
      await new Promise((resolve) => push(now + hold, 0, resolve));
    }
  } catch (error) {
    how = error.message === "broken" ? "error" : "crash";
  }
  check();
  stream.end = how + " " + now;
}

async function main() {
  for (const stream of streams) read(stream);
  let steps = 0;
  while (steps++ < 100000) {
    await new Promise((resolve) => setImmediate(resolve));
    if (heap.length === 0) break;
    const item = pop();
    if (item.dead) continue;
    now = item.at;
    item.run();
  }
  const out = streams.map((s) => "got " + (s.got.join(",") || "-") + " ; " + (s.end || "stuck") + " ; returns " + s.returns + " ; timers " + s.left);
  process.stdout.write(out.join("\n") + "\n");
}
main();
