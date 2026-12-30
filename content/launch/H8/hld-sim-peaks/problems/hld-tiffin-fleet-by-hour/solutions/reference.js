/** The servers of each of the 24 hours as a list, or null when no plan holds every need. */
function plan(need) {
  const wanted = need.orders.map((o) => Math.max(1, Math.ceil((o * 100) / (70 * need.server_rps))));
  const fleet = wanted.map((most, h) => {
    for (let ahead = 1; ahead <= need.delay; ahead++) most = Math.max(most, wanted[(h + ahead) % 24]);
    return most;
  });
  for (let step = 47; step >= 0; step--) {
    const h = step % 24;
    fleet[h] = Math.max(fleet[h], fleet[(h + 1) % 24] - need.most_new);
  }
  const all = fleet.reduce((sum, n) => sum + n, 0);
  return Math.max(...fleet) > need.most || all * need.price > need.budget ? null : fleet;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** A day of the app with this plan. The hour before hour 0 is hour 23. */
function simulate(need, design) {
  const before = (h, back) => design[(h - back + 24) % 24];
  const ready = design.map((n, h) => {
    for (let back = 1; back <= need.delay; back++) n = Math.min(n, before(h, back));
    return n;
  });
  return {
    ready,
    starts: Math.max(...design.map((n, h) => n - before(h, 1))),
    most: Math.max(...design),
    cost: design.reduce((sum, n) => sum + n, 0) * need.price,
  };
}

/** Each need with true when this plan holds it. */
function report(need, design) {
  const good = (n) => Number.isInteger(n) && 1 <= n && n <= 500;
  if (!Array.isArray(design) || design.length !== 24 || !design.every(good)) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["load", need.orders.every((o, h) => o * 100 <= 70 * m.ready[h] * need.server_rps)],
    ["starts", m.starts <= need.most_new],
    ["most", m.most <= need.most],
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
