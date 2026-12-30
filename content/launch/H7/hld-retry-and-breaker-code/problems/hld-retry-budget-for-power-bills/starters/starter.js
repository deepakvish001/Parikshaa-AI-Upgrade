class RetryBudget {
  constructor(percent, spare, window) {
    // TODO: the settings, and what you must remember
  }

  first(now) {
  }

  mayRetry(now) {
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
