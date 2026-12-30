/** One rule for all three days as { target, least, hold }, or null when no rule holds every need. */
function rule(need) {
  // TODO: choose target, least and hold
  return { target: 50, least: 10, hold: 0 };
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
