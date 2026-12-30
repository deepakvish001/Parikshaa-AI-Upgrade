/** Sends one reading; returns the status of the last call. */
function deliver(call, sleep, jitter, base, cap, limit) {
  // TODO: wait and call again when it is worth it
  return call();
}

// ---- The program around your function. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [base, cap, limit] = lines[1].split(" ").map(Number);
  const numbers = lines[2].split(" ").map(Number);
  let clock = 0;
  let used = 0;
  const sleep = (ms) => {
    clock += ms;
  };

  const jitter = () => numbers[used++ % numbers.length];
  const out = [];
  for (const line of lines.slice(3)) {
    const [name, ...plan] = line.split(" ");
    const begins = [];
    const call = () => {
      const [status, ms] = plan[Math.min(begins.length, plan.length - 1)].split(":");
      begins.push(clock);
      clock += Number(ms);
      return status;
    };

    const status = deliver(call, sleep, jitter, base, cap, limit);
    out.push([name, status, "calls", ...begins, "end", clock].join(" "));
  }

  console.log(out.join("\n"));
}

main();
