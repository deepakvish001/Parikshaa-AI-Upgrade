/** The staff of the day as { scan, read, upload, move }, or null when no design holds every need. */
function plan(need) {
  // TODO: work the design out from need
  return { scan: 1, read: 1, upload: 1, move: 0 };
}

// ---- The simulator. The judge runs your design in the same one. ----
/** One day in the centre: the smallest team, the fullest disk, the sheets left in the evening, the price. */
function simulate(need, { scan, read, upload, move }) {
  let [paper, scanned, checked, fullest] = [0, 0, 0, 0]; // checked is the read pile
  need.sheets.forEach((came, t) => {
    const moved = t >= need.noon ? move : 0;
    const [scanRate, readRate, uploadRate] = need.rates[t];
    paper += came;
    checked -= Math.min(checked, Math.max(0, upload + moved) * uploadRate);
    let done = Math.min(scanned, Math.max(0, read - moved) * readRate);
    scanned -= done;
    checked += done;
    done = Math.min(paper, scan * scanRate);
    paper -= done;
    scanned += done;
    fullest = Math.max(fullest, scanned + checked);
  });

  const { prices } = need;
  const cost = scan * prices[0] + read * prices[1] + upload * prices[2] + Math.abs(move) * need.move_price;
  return { smallest: Math.min(read - move, upload + move), fullest, left: paper + scanned + checked, cost };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  if (Object.keys(design).length !== 4) return [["design", false]];
  const inside = (name, low, high) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (!["scan", "read", "upload"].every((name) => inside(name, 1, 15)) || !inside("move", -14, 14)) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["staff", m.smallest >= 1],
    ["disk", m.fullest <= need.room],
    ["evening", m.left === 0],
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
