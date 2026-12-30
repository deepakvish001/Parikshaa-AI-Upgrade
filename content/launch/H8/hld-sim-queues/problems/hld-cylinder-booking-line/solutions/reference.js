/** The agents and the queue as { workers, queue_limit }, or null when no design holds every need. */
function plan(need) {
  const callers = need.calls.reduce((sum, n) => sum + n, 0);
  let best = null;
  let price = Infinity;
  for (let workers = 1; workers <= 100; workers++) {
    let [low, high] = [1, 501]; // the shortest queue that refuses few enough; 501 is none
    while (low < high) {
      const middle = Math.floor((low + high) / 2);
      if (simulate(need, { workers, queue_limit: middle }).refused * 100 <= need.max_refused * callers) high = middle;
      else low = middle + 1;
    }
    if (low === 501) continue;
    const design = { workers, queue_limit: low };
    const { wait, cost } = simulate(need, design);
    if (wait <= need.limit && cost < price) [price, best] = [cost, design];
  }
  return price > need.budget ? null : best;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** One day on the phone: callers refused, the longest wait of a caller who joined, and the price. */
function simulate(need, { workers, queue_limit }) {
  const can = workers * need.per_worker;
  let [waiting, refused, wait] = [0, 0, 0];
  for (const calls of need.calls) {
    const joined = Math.min(calls, queue_limit - waiting);
    refused += calls - joined;
    waiting += joined;
    if (waiting > 0) wait = Math.max(wait, Math.floor((waiting - 1) / can)); // the last caller in the queue
    waiting -= Math.min(waiting, can);
  }
  return { refused, wait, cost: workers * need.worker_price + queue_limit * need.line_price };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  if (Object.keys(design).length !== 2) return [["design", false]];
  const inside = (name, low, high) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (!inside("workers", 1, 100) || !inside("queue_limit", 1, 500)) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["refused", m.refused * 100 <= need.max_refused * need.calls.reduce((sum, n) => sum + n, 0)],
    ["wait", m.wait <= need.limit],
    ["cost", m.cost <= need.budget],
  ];
}

const [, ...cases] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
for (const line of cases) {
  const need = JSON.parse(line);
  const design = plan(need);
  console.log(JSON.stringify(design));
  console.log(design === null ? "no design" : report(need, design).map(([name, ok]) => `${name}:${ok ? "ok" : "fail"}`).join(" "));
}
