class LeaseQueue {
  constructor(lease) {
    // TODO: keep the lease, and what you need for each report
  }

  add(now, name) {
  }

  /** The report as { name, receipt }, or null. */
  take(now) {
    return null;
  }

  ack(now, receipt) {
    return false;
  }

  extend(now, receipt) {
    return false;
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const queue = new LeaseQueue(Number(lines[1]));
  const receipts = new Map();
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, time, x] = line.split(" ");
    const now = Number(time);
    if (kind === "add") {
      queue.add(now, x);
    } else if (kind === "take") {
      const got = queue.take(now);
      if (got) receipts.set(x, got.receipt);
      out.push(`${x} ${got ? got.name : "nothing"}`);
    } else if (kind === "crash") {
      receipts.delete(x);
    } else if (receipts.has(x)) {
      const good = kind === "ack" ? queue.ack(now, receipts.get(x)) : queue.extend(now, receipts.get(x));
      out.push(`${x} ${good ? "yes" : "no"}`);
    }
  }

  console.log(out.join("\n"));
}

main();
