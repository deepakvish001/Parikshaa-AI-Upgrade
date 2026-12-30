class FairLine {
  constructor(cap) {
    // TODO: what do you keep for each customer, and what for the circle?
  }

  add(customer, video) {
  }

  /** The turn as { customer, video }, or null. */
  take() {
    return null;
  }

  done(customer, video) {
  }

  crash(customer, video) {
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const line = new FairLine(Number(lines[1]));
  const given = new Map();
  const out = [];
  for (const row of lines.slice(2)) {
    const [kind, name, video] = row.split(" ");
    if (kind === "add") {
      line.add(name, video);
    } else if (kind === "take") {
      const job = line.take();
      if (job) given.set(name, job);
      out.push(job ? `${name} ${job.customer} ${job.video}` : `${name} nothing`);
    } else if (given.has(name)) {
      const job = given.get(name);
      given.delete(name);
      if (kind === "done") line.done(job.customer, job.video);
      else line.crash(job.customer, job.video);
    }
  }

  console.log(out.join("\n"));
}

main();
