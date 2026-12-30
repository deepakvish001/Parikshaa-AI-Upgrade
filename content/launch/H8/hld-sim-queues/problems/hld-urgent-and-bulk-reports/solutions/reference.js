/** The workers and the size of a piece as { urgent_only, shared, piece }, or null when no design holds every need. */
function plan(need) {
  const rows = need.arrivals;
  // hands that the urgent reports need at least: all that come in minutes a to b must be sent in b - a + limit minutes
  let hands = 0;
  for (let a = 0; a < rows.length; a++) {
    let total = 0;
    for (let b = a; b < rows.length; b++) {
      total += rows[b][0];
      hands = Math.max(hands, Math.ceil(total / (b - a + need.urgent_limit)));
    }
  }
  const busy = [...rows.keys()].filter((m) => rows[m][1] > 0);
  const time = busy.length > 0 ? busy.at(-1) - busy[0] + need.bulk_limit : 1;
  const bundles = rows.reduce((sum, row) => sum + row[1], 0);

  const pairs = [];
  for (let lone = 0; lone <= 30; lone++) {
    for (let shared = 1; shared <= 30; shared++) {
      const cost = lone * need.urgent_price + shared * need.shared_price;
      if (cost <= need.budget && lone + shared >= hands) pairs.push({ cost, lone, shared });
    }
  }
  pairs.sort((a, b) => a.cost - b.cost);
  for (const { lone, shared } of pairs) {
    for (let piece = need.bulk_work; piece > 0; piece--) {
      const parts = Math.ceil(need.bulk_work / piece);
      if (shared * time < bundles * (need.bulk_work + parts * need.open_time)) break; // smaller pieces only add more opening
      const design = { urgent_only: lone, shared, piece };
      if (report(need, design).every(([, ok]) => ok)) return design;
    }
  }
  return null;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** The whole morning with this design: the slowest urgent report, the slowest piece, and the price. */
function simulate(need, { urgent_only, shared, piece }) {
  const urgent = []; // minutes of arrival
  const bulk = []; // [minute of arrival, length]
  let [sent, begun] = [0, 0]; // how many of each list are taken
  const back = new Map(); // minute: shared workers who are free again then
  const busyUntil = (minute, workers) => back.set(minute, (back.get(minute) ?? 0) + workers);
  let [free, slowUrgent, slowBulk] = [shared, 0, 0];
  for (let minute = 0; minute < need.arrivals.length || sent < urgent.length || begun < bulk.length; minute++) {
    free += back.get(minute) ?? 0;
    const [reports, bundles] = need.arrivals[minute] ?? [0, 0];
    for (let i = 0; i < reports; i++) urgent.push(minute);
    for (let i = 0; i < bundles; i++) {
      for (let left = need.bulk_work; left > 0; left -= piece) bulk.push([minute, Math.min(left, piece)]);
    }
    const taken = Math.min(urgent.length - sent, urgent_only + free);
    for (let i = 0; i < taken; i++) slowUrgent = Math.max(slowUrgent, minute + 1 - urgent[sent++]);
    const helping = Math.max(0, taken - urgent_only); // shared workers on urgent reports
    free -= helping;
    busyUntil(minute + 1, helping);
    for (; free > 0 && begun < bulk.length; free--) {
      const [came, length] = bulk[begun++];
      const done = minute + need.open_time + length;
      busyUntil(done, 1);
      slowBulk = Math.max(slowBulk, done - came);
    }
  }
  return { urgent: slowUrgent, bulk: slowBulk, cost: urgent_only * need.urgent_price + shared * need.shared_price };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  if (Object.keys(design).length !== 3) return [["design", false]];
  const inside = (name, low, high) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (!inside("urgent_only", 0, 30) || !inside("shared", 1, 30) || !inside("piece", 1, 30)) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["urgent", m.urgent <= need.urgent_limit],
    ["bulk", m.bulk <= need.bulk_limit],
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
