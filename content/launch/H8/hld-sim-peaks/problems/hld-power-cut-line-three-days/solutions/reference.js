/** One rule for all three days as { target, least, hold }, or null when no rule holds every need. */
function rule(need) {
  const total = (fleet, least) => fleet.reduce((sum, n) => sum + Math.max(n, least), 0);
  /** Do all three days hold with this least? A fleet here is what the rule asks for without it. */
  const keeps = (fleets, least) =>
    Object.entries(need.days).every(([day, calls]) => {
      let lost = 0;
      calls.forEach((n, i) => {
        let live = Math.max(fleets[day][i], least);
        if (day === "outage" && i === need.cut_at) live -= Math.ceil(live / need.zones);
        lost += Math.max(0, n - live * need.per_server);
      });
      return lost <= need.lost_limit[day];
    });

  let best = null;
  let fewest = Infinity;
  const room = Math.floor(need.budget / need.price);
  for (let target = 10; target <= 100; target++) {
    for (let hold = 0; hold <= 8; hold++) {
      const fleets = {};
      for (const [day, calls] of Object.entries(need.days)) {
        const want = calls.map((n) => Math.ceil((n * 100) / (target * need.per_server)));
        fleets[day] = want.map((_, i) => Math.max(0, ...want.slice(Math.max(0, i - 1 - hold), i)));
      }
      const largest = Math.max(...Object.values(fleets).flat());
      if (largest > need.quota || total(fleets.normal, 1) > room) break; // a longer hold only adds servers
      let [low, high] = [1, Math.min(200, need.quota)];
      if (!keeps(fleets, high)) continue;
      while (low < high) {
        const middle = Math.floor((low + high) / 2);
        if (keeps(fleets, middle)) high = middle;
        else low = middle + 1;
      }
      const sum = total(fleets.normal, low);
      if (sum <= room && sum < fewest) [fewest, best] = [sum, { target, least: low, hold }];
    }
  }
  return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** The three days under this rule: for each the lost calls, the largest fleet, and the sum of the fleet over its slots. */
function simulate(need, { target, least, hold }) {
  const out = {};
  for (const [day, calls] of Object.entries(need.days)) {
    const want = [];
    let [lost, largest, total] = [0, 0, 0];
    calls.forEach((n, i) => {
      const fleet = Math.max(least, ...want.slice(Math.max(0, i - 1 - hold)));
      let live = fleet;
      if (day === "outage" && i === need.cut_at) live -= Math.ceil(fleet / need.zones);
      lost += Math.max(0, n - live * need.per_server);
      largest = Math.max(largest, fleet);
      total += fleet;
      want.push(Math.ceil((n * 100) / (target * need.per_server)));
    });
    out[day] = { lost, largest, total };
  }
  out.cost = out.normal.total * need.price;
  return out;
}

/** Each need with true when this rule holds it. */
function report(need, design) {
  if (Object.keys(design).length !== 3) return [["design", false]];
  const inside = (name, low, high) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (!inside("target", 10, 100) || !inside("least", 1, 200) || !inside("hold", 0, 8)) return [["design", false]];
  const m = simulate(need, design);
  const days = ["normal", "festival", "outage"];
  return [
    ...days.map((day) => [day, m[day].lost <= need.lost_limit[day]]),
    ["quota", days.every((day) => m[day].largest <= need.quota)],
    ["cost", m.cost <= need.budget],
  ];
}

const [, ...cases] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
for (const line of cases) {
  const need = JSON.parse(line);
  const design = rule(need);
  console.log(JSON.stringify(design));
  console.log(design === null ? "no design" : report(need, design).map(([name, ok]) => `${name}:${ok ? "ok" : "fail"}`).join(" "));
}
