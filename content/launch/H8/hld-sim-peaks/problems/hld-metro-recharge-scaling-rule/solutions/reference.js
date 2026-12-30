/** The scaling rule as { up, down, step }, or null when no rule holds every need. */
function rule(need) {
  let best = null;
  let price = Infinity;
  for (let up = 5; up <= 100; up += 5) {
    for (let down = 0; down < 100; down += 5) {
      for (let step = 1; step <= 10; step++) {
        const design = { up, down, step };
        const { overload, turns, cost } = simulate(need, design);
        if (overload === 0 && turns <= need.max_turns && cost < price) [price, best] = [cost, design];
      }
    }
  }
  return price > need.budget ? null : best;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** One day under this rule: the slots with overload, the turns and the bill. */
function simulate(need, { up, down, step }) {
  let n = need.start;
  let way = 0; // of the last change: 1 for an add, -1 for a remove
  let [overload, turns, cost] = [0, 0, 0];
  need.load.forEach((load, i) => {
    const room = n * need.server_rps;
    if (load > room) overload += 1;
    cost += n * need.price;
    if (i === need.load.length - 1) return;
    let after = n;
    if (load * 100 > up * room) after = Math.min(need.most, n + step);
    else if (load * 100 < down * room) after = Math.max(need.least, n - step);
    if (after !== n) {
      const now = after > n ? 1 : -1;
      if (way === -now) turns += 1;
      way = now;
    }
    n = after;
  });
  return { overload, turns, cost };
}

/** Each need with true when this rule holds it. */
function report(need, design) {
  if (Object.keys(design).length !== 3) return [["design", false]];
  const inside = (name, low, high) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  const fives = design.up % 5 === 0 && design.down % 5 === 0;
  if (!inside("up", 5, 100) || !inside("down", 0, 95) || !inside("step", 1, 10) || !fives) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["overload", m.overload === 0],
    ["turns", m.turns <= need.max_turns],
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
