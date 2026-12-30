/** The staff of the day as { scan, read, upload, move }, or null when no design holds every need. */
function plan(need) {
  const sum = (list) => list.reduce((all, n) => all + n, 0);
  const total = sum(need.sheets);
  /** What stage 0, 1 or 2 hands on in each slot. Sheets of the same slot count only for the scanners. */
  const stage = (comes, people, later, which) => {
    let pile = 0;
    return comes.map((came, t) => {
      if (which === 0) pile += came;
      const done = Math.min(pile, (t < need.noon ? people : later) * need.rates[t][which]);
      pile -= done;
      if (which !== 0) pile += came;
      return done;
    });
  };
  const holds = (scanned, read, upload, move) => {
    const out = stage(read, upload, upload + move, 2);
    let disk = 0;
    for (const [t, done] of out.entries()) {
      disk += scanned[t] - done;
      if (disk > need.room) return false;
    }
    return sum(out) === total;
  };

  let best = null;
  let price = need.budget + 1;
  for (let scan = 1; scan <= 15; scan++) {
    const scanned = stage(need.sheets, scan, scan, 0);
    if (sum(scanned) < total) continue;
    for (let reader = 1; reader <= 15; reader++) {
      for (let move = -14; move < reader; move++) {
        const fixed = scan * need.prices[0] + reader * need.prices[1] + Math.abs(move) * need.move_price;
        let low = Math.max(1, 1 - move);
        let high = Math.min(15, Math.floor((price - 1 - fixed) / need.prices[2])); // more uploaders would not be cheaper than the best
        if (low > high) continue;
        const read = stage(scanned, reader, reader - move, 1);
        if (sum(read) < total || !holds(scanned, read, high, move)) continue;
        while (low < high) {
          const middle = Math.floor((low + high) / 2);
          if (holds(scanned, read, middle, move)) high = middle;
          else low = middle + 1;
        }
        best = { scan, read: reader, upload: low, move };
        price = fixed + low * need.prices[2];
      }
    }
  }
  return best;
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
