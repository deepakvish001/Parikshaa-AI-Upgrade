class LeaseQueue {
  constructor(lease) {
    this.lease = lease;
    this.line = []; // reports in the order they were added: { name, freeFrom, latest }
    this.takes = 0;
  }

  add(now, name) {
    this.line.push({ name, freeFrom: now, latest: 0 });
  }

  /** The report as { name, receipt }, or null. */
  take(now) {
    const report = this.line.find((r) => r.freeFrom <= now);
    if (!report) return null;
    this.takes += 1;
    report.latest = this.takes;
    report.freeFrom = now + this.lease;
    return { name: report.name, receipt: { report, number: this.takes } };
  }

  /** Is this the report's latest take, and does its lease still run? */
  good(now, { report, number }) {
    return report.latest === number && now < report.freeFrom && this.line.includes(report);
  }

  ack(now, receipt) {
    if (!this.good(now, receipt)) return false;
    this.line.splice(this.line.indexOf(receipt.report), 1);
    return true;
  }

  extend(now, receipt) {
    if (!this.good(now, receipt)) return false;
    receipt.report.freeFrom = now + this.lease;
    return true;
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
