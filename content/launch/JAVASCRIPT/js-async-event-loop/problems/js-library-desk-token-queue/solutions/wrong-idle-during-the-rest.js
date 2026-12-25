"use strict";
const lines = require("fs").readFileSync(0, "utf8").split("\n");

function makeDesk() {
  const urgentLine = [];
  const normalLine = [];
  let busy = false;
  async function start() {
    const job = urgentLine.length ? urgentLine.shift() : normalLine.shift();
    let failed = false;
    let result;
    try {
      result = await job.task();
    } catch (error) {
      failed = true;
      result = error;
    }
    busy = false;
    if (urgentLine.length + normalLine.length > 0) {
      setTimeout(() => {
        if (urgentLine.length + normalLine.length > 0) start();
      }, 0);
    }
    if (failed) job.reject(result);
    else job.resolve(result);
  }
  return {
    add(task, urgent) {
      return new Promise((resolve, reject) => {
        (urgent ? urgentLine : normalLine).push({ task, resolve, reject });
        if (!busy) {
          busy = true;
          queueMicrotask(start);
        }
      });
    },
  };
}

// A zero timer of this program: one first-in, first-out queue with no real waiting.
globalThis.setTimeout = (run) => setImmediate(run);

const [m, s] = lines[0].split(" ").map(Number);
const tasks = [];
for (let i = 1; i <= m; i++) {
  const [flag, ...steps] = lines[i].trim().split(" ");
  tasks.push({ urgent: flag === "1", steps: steps.filter((x) => x !== "-") });
}
const out = [];
const say = (text) => {
  if (out.length < 40000) out.push(text);
};
let running = 0;
let added = 0;
let settled = 0;
const desk = makeDesk();

function add(i) {
  const { urgent, steps } = tasks[i - 1];
  const name = "T" + i;
  let calls = 0;
  const task = async () => {
    if (++calls > 1) {
      say("again " + name);
      return;
    }
    if (running > 0) say("overlap " + name);
    running++;
    say("start " + name);
    for (const step of steps) {
      if (step === "m") queueMicrotask(() => say("micro " + name));
      else if (step === "t") setTimeout(() => say("timer " + name), 0);
      else if (step === "w") {
        await new Promise((resolve) => setTimeout(resolve, 0));
        say("back " + name);
      } else if (step[0] === "a") add(Number(step.slice(1)));
    }
    say("end " + name);
    running--;
    if (steps[steps.length - 1] === "f") throw new Error(name);
    return name;
  };
  added++;
  desk.add(task, urgent).then(
    (value) => {
      settled++;
      say((value === name ? "done " : "wrong-value ") + name);
    },
    (error) => {
      settled++;
      say((error && error.message === name ? "fail " : "wrong-error ") + name);
    }
  );
}

process.on("exit", () => {
  if (settled < added) out.push("stuck");
  process.stdout.write(out.join("\n") + "\n");
});

for (let i = m + 1; i <= m + s; i++) {
  const [word, x] = lines[i].trim().split(" ");
  if (word === "log") say(x);
  else if (word === "micro") queueMicrotask(() => say(x));
  else if (word === "timer") setTimeout(() => say(x), 0);
  else if (word === "add") add(Number(x));
  else setTimeout(() => add(Number(x)), 0);
}
