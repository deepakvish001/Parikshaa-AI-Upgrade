/** The workers and the shift as { workers, extra, start }, or null when no design holds every need. */
function plan(need) {
  const slots = need.arrivals.length;
  // a queue longer than the photos of the last limit + 1 slots holds one that is too old
  const room = need.arrivals.map((_, t) => need.arrivals.slice(Math.max(0, t - need.limit), t + 1).reduce((sum, n) => sum + n, 0));
  room[slots - 1] = 0;
  const holds = (workers, extra, start) => {
    let queue = 0;
    return need.arrivals.every((came, t) => {
      const there = start <= t && t < start + need.shift ? workers + extra : workers;
      queue = Math.max(0, queue + came - there * need.per_worker);
      return queue <= room[t];
    });
  };

  const most = Math.min(60, need.licences);
  let best = null;
  let price = Infinity;
  for (let start = 0; start < slots; start++) {
    let extra = most;
    for (let workers = 1; workers <= Math.min(most, need.budget / need.worker_price); workers++) {
      if (!holds(workers, extra, start)) continue;
      while (extra > 0 && holds(workers, extra - 1, start)) extra -= 1;
      const cost = workers * need.worker_price + extra * need.extra_price;
      if (workers + extra <= need.licences && cost < price) [price, best] = [cost, { workers, extra, start }];
      if (extra === 0) break;
    }
  }
  return price > need.budget ? null : best;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** One day with these workers: the greatest age at a count, what is left at the end, and the price. */
function simulate(need, { workers, extra, start }) {
  const queue = []; // [slot, photos], the oldest in front
  let oldest = 0;
  need.arrivals.forEach((came, t) => {
    if (came > 0) queue.push([t, came]);
    const there = workers + (start <= t && t < start + need.shift ? extra : 0);
    let can = there * need.per_worker;
    while (queue.length > 0 && can > 0) {
      const done = Math.min(can, queue[0][1]);
      can -= done;
      queue[0][1] -= done;
      if (queue[0][1] === 0) queue.shift();
    }
    if (queue.length > 0) oldest = Math.max(oldest, t - queue[0][0]);
  });
  const left = queue.reduce((sum, [, photos]) => sum + photos, 0);
  return { oldest, left, cost: workers * need.worker_price + extra * need.extra_price };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  if (Object.keys(design).length !== 3) return [["design", false]];
  const inside = (name, low, high) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (!inside("workers", 1, 60) || !inside("extra", 0, 60) || !inside("start", 0, 47)) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["oldest", m.oldest <= need.limit],
    ["closing", m.left === 0],
    ["licences", design.workers + design.extra <= need.licences],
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
