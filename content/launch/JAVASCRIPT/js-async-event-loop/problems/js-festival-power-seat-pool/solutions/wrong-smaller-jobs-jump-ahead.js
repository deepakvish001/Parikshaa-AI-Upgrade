"use strict";
const input = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const word = () => input[pos++];
const num = () => Number(input[pos++]);

function runStalls(jobs, units) {
  return new Promise((resolve) => {
    const results = new Array(jobs.length);
    let free = units;
    const started = new Set();
    let left = jobs.length;
    if (left === 0) return resolve(results);
    async function start(i) {
      const job = jobs[i];
      free -= job.size;
      try {
        const value = await new Promise((done) => done(job.run()));
        results[i] = { ok: true, value };
      } catch (error) {
        results[i] = { ok: false, error: error.message };
      }
      free += job.size;
      left--;
      if (left === 0) resolve(results);
      else pump();
    }
    function pump() {
      for (let i = 0; i < jobs.length; i++) {
        if (!started.has(i) && jobs[i].size <= free) {
          started.add(i);
          start(i);
        }
      }
    }
    pump();
  });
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

const n = num();
const units = num();
const log = [];
let used = 0;
let calls = 0;
const jobs = [];
for (let i = 1; i <= n; i++) {
  const size = num();
  const how = word();
  const d = num();
  const v = num();
  const run = () => {
    if (++calls > 2 * n + 5) throw new Error("too many calls");
    log.push("start " + i + " " + now);
    if (how === "throw") throw new Error("e" + v);
    used += size;
    if (used > units) log.push("overload " + i);
    return new Promise((resolve, reject) => {
      push(now + d, 0, () => {
        used -= size;
        if (how === "ok") resolve(v);
        else reject(new Error("e" + v));
      });
    });
  };
  jobs.push({ size, run });
}

async function main() {
  let results = null;
  let at = 0;
  let crash = false;
  try {
    runStalls(jobs, units).then(
      (r) => {
        results = r;
        at = now;
      },
      () => {
        crash = true;
      }
    );
  } catch (error) {
    crash = true;
  }
  let steps = 0;
  while (steps++ < 100000) {
    await new Promise((resolve) => setImmediate(resolve));
    if (heap.length === 0) break;
    const item = pop();
    now = item.at;
    item.run();
  }
  if (crash || !Array.isArray(results)) log.push(crash ? "crash" : "stuck");
  else {
    for (let i = 0; i < results.length; i++) {
      const r = results[i];
      log.push(i + 1 + " " + (!r ? "missing" : r.ok ? "ok " + r.value : "fail " + r.error));
    }
    log.push("end " + at);
  }
  process.stdout.write(log.join("\n") + "\n");
}
main();
