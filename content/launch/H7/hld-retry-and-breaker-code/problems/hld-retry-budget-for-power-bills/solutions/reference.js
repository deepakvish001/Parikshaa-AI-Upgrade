class RetryBudget {
  constructor(percent, spare, window) {
    Object.assign(this, { percent, spare, window, calls: [], used: [] });
  }

  first(now) {
    this.calls.push(now);
  }

  mayRetry(now) {
    for (const times of [this.calls, this.used]) {
      while (times.length > 0 && now - times[0] >= this.window) times.shift();
    }
    const allowed = Math.max(this.spare, Math.floor((this.calls.length * this.percent) / 100));
    if (this.used.length >= allowed) return false;
    this.used.push(now);
    return true;
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const budget = new RetryBudget(...lines[1].split(" ").map(Number));
  const stopped = new Set();
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, now, name] = line.split(" ");
    if (kind === "pay") {
      budget.first(Number(now));
    } else if (!stopped.has(name)) {
      const again = budget.mayRetry(Number(now));
      if (!again) stopped.add(name);
      out.push(`${name} ${again ? "retry" : "stop"}`);
    }
  }
  console.log(out.join("\n"));
}

main();
