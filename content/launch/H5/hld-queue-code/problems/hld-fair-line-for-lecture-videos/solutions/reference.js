class FairLine {
  constructor(cap) {
    this.cap = cap;
    this.circle = []; // customers with a video waiting, the next turn first
    this.customers = new Map(); // customer -> { queue, running }
  }

  /** What is kept of a customer whose video comes in: only an empty queue brings the customer into the circle. */
  join(customer) {
    if (!this.customers.has(customer)) this.customers.set(customer, { queue: [], running: 0 });
    const own = this.customers.get(customer);
    if (own.queue.length === 0) this.circle.push(customer);
    return own;
  }

  add(customer, video) {
    this.join(customer).queue.push(video);
  }

  /** The turn as { customer, video }, or null. */
  take() {
    const at = this.circle.findIndex((c) => this.customers.get(c).running < this.cap);
    if (at < 0) return null;
    const [customer] = this.circle.splice(at, 1);
    const own = this.customers.get(customer);
    own.running += 1;
    const video = own.queue.shift();
    if (own.queue.length > 0) this.circle.push(customer);
    return { customer, video };
  }

  done(customer, video) {
    this.customers.get(customer).running -= 1;
  }

  crash(customer, video) {
    this.done(customer, video);
    this.join(customer).queue.unshift(video);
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
