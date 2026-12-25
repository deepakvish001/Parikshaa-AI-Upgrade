"use strict";
const input = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const word = () => input[pos++];
const num = () => Number(input[pos++]);

async function askWithRetry(ask, tries, limit, gap, clock) {
  let reason;
  for (let k = 1; k <= tries; k++) {
    const call = ask(k);
    let timer;
    const late = new Promise((resolve, reject) => {
      timer = clock.setTimeout(() => {
        call.cancel();
        reject(new Error("late"));
      }, limit);
    });
    try {
      return await Promise.race([call.promise, late]);
    } catch (error) {
      reason = error;
    } finally {
      clock.clearTimeout(timer);
    }
    if (reason.message === "gone" || k === tries) break;
    await new Promise((resolve) => clock.setTimeout(resolve, gap * k));
  }
  throw reason;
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
const tries = num();
const limit = num();
const gap = num();
const requests = [];
for (let i = 1; i <= q; i++) {
  const plan = [];
  for (let j = 0; j < tries; j++) plan.push({ how: word(), d: num() });
  requests.push({ i, plan, asks: [], cancels: [], end: null, left: 0, mine: new Map() });
}

function start(request) {
  const ask = (k) => {
    if (request.asks.length > tries + 2) throw new Error("too many asks");
    request.asks.push(now);
    const e = request.plan[k - 1] || { how: "never", d: 0 };
    const promise = new Promise((resolve, reject) => {
      if (e.how === "never") return;
      push(now + e.d, 0, () => {
        if (e.how === "ok") resolve(request.i * 100 + k);
        else reject(new Error(e.how));
      });
    });
    promise.catch(() => {});
    return { promise, cancel: () => request.cancels.push(k) };
  };
  const clock = {
    setTimeout(run, delay) {
      const id = order + 1;
      request.mine.set(id, push(now + delay, 1, () => {
        request.mine.delete(id);
        run();
      }));
      return id;
    },
    clearTimeout(id) {
      const item = request.mine.get(id);
      if (item) item.dead = true;
      request.mine.delete(id);
    },
  };
  const finish = (text) => {
    request.end = text + " at " + now;
    request.left = request.mine.size;
  };
  askWithRetry(ask, tries, limit, gap, clock).then(
    (value) => finish("ok " + value),
    (error) => finish("fail " + (error && error.message))
  );
}

async function main() {
  for (const request of requests) start(request);
  let steps = 0;
  while (steps++ < 100000) {
    await new Promise((resolve) => setImmediate(resolve));
    if (heap.length === 0) break;
    const item = pop();
    if (item.dead) continue;
    now = item.at;
    item.run();
  }
  const out = requests.map(
    (r) => (r.end || "stuck") + " ; asks " + (r.asks.join(",") || "-") + " ; cancels " + (r.cancels.join(",") || "-") + " ; timers " + r.left
  );
  process.stdout.write(out.join("\n") + "\n");
}
main();
