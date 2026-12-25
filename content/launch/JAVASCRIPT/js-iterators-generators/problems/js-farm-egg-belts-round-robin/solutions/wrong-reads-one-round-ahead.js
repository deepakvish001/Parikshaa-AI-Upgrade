const lines = require("fs").readFileSync(0, "utf8").split("\n");

function* roundRobin(belts) {
  const open = [];
  try {
    for (const belt of belts) open.push(belt[Symbol.iterator]());
    while (open.length > 0) {
      const round = [];
      for (let i = 0; i < open.length; ) {
        let step;
        try {
          step = open[i].next();
        } catch (error) {
          open.splice(i, 1);
          throw error;
        }
        if (step.done) open.splice(i, 1);
        else {
          round.push(step.value);
          i++;
        }
      }
      yield* round;
    }
  } finally {
    for (const it of open) it.return();
  }
}

let pos = 0;
const t = Number(lines[pos++]);
const out = [];
for (let c = 0; c < t; c++) {
  const [k, want] = lines[pos++].split(" ").map(Number);
  const calls = new Array(k).fill(0);
  const closed = [];
  let opened = 0;
  const belts = [];
  for (let b = 0; b < k; b++) {
    const p = lines[pos++].trim().split(" ");
    const kind = p[0];
    const nums = p.slice(1).map(Number);
    belts.push({
      [Symbol.iterator]() {
        opened++;
        let at = 0;
        return {
          next() {
            calls[b]++;
            if (kind === "endless") return { done: false, value: nums[0] + at++ * nums[1] };
            if (at < nums[0]) return { done: false, value: nums[++at] };
            if (kind === "jam") throw new Error(`jam ${b + 1}`);
            return { done: true, value: undefined };
          },
          return() {
            closed.push(b + 1);
            return { done: true, value: undefined };
          },
        };
      },
    });
  }
  const eggs = [];
  let result = "ok";
  if (want > 0) {
    try {
      for (const egg of roundRobin(belts)) {
        eggs.push(egg);
        if (eggs.length === want) break;
      }
    } catch (error) {
      result = error.message;
    }
  }
  out.push(["eggs", ...eggs].join(" "), ["calls", ...calls].join(" "), `opened ${opened}`, ["closed", ...closed].join(" "), result);
}
console.log(out.join("\n"));
