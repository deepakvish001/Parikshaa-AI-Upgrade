class Scheduler {
  constructor(jobs, lease, pause, tries) {
    // TODO: the settings and a record for each job
  }

  claim(now) {
    return null;
  }

  finish(now, number, ok) {
    return "late";
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const settings = lines[1].split(" ").map(Number);
  const jobs = [];
  const held = new Map();
  const out = [];
  let scheduler = null;
  for (const line of lines.slice(2)) {
    const [word, ...rest] = line.split(" ");
    if (word === "job") {
      const [name, at, every, after] = rest;
      jobs.push({ name, at: Number(at), every: Number(every), after: after === "-" ? [] : after.split(",") });
      continue;
    }

    scheduler ??= new Scheduler(jobs, ...settings);
    const now = Number(rest[0]);
    const worker = rest[1];
    const number = held.get(worker);
    held.delete(worker);
    if (word === "claim") {
      const got = scheduler.claim(now);
      if (got !== null) held.set(worker, got.number);
      out.push(got === null ? `${worker} none` : `${worker} ${got.name} ${got.number}`);
    } else {
      out.push(`${worker} ${number === undefined ? "nothing" : scheduler.finish(now, number, word === "ok")}`);
    }
  }

  console.log(out.join("\n"));
}

main();
