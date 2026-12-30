/** The contracts to sign as { full, market }, or null when no design holds every need. */
function mix(need) {
  // for k running servers: the extra server-hours of the season
  const [inside, outside] = [new Array(601).fill(0), new Array(601).fill(0)];
  let [peakIn, peakOut, allDays] = [0, 0, 0];
  for (const [days, wanted] of need.kinds) {
    allDays += days;
    wanted.forEach((servers, h) => {
      const market = need.open <= h && h < need.close;
      const table = market ? inside : outside;
      for (let k = 0; k < servers; k++) table[k] += days * (servers - k);
      if (market) peakIn = Math.max(peakIn, servers);
      else peakOut = Math.max(peakOut, servers);
    });
  }
  let best = null;
  let price = Infinity;
  for (let full = Math.max(0, peakOut - need.spare); full <= 300; full++) {
    for (let market = Math.max(0, peakIn - need.spare - full); market <= 300; market++) {
      if (full * need.full_deposit + market * need.market_deposit > need.cash) break;
      const contracts = allDays * (full * need.full_price + market * need.market_price);
      const cost = contracts + (outside[full] + inside[full + market]) * need.hour_price;
      if (cost < price) [price, best] = [cost, { full, market }];
    }
  }
  return price > need.budget ? null : best;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** The season with these contracts: the most extra servers in an hour, the deposit and the bill. */
function simulate(need, { full, market }) {
  let [most, hours, allDays] = [0, 0, 0];
  for (const [days, wanted] of need.kinds) {
    allDays += days;
    wanted.forEach((servers, h) => {
      const running = full + (need.open <= h && h < need.close ? market : 0);
      const extra = Math.max(0, servers - running);
      most = Math.max(most, extra);
      hours += days * extra;
    });
  }
  const contracts = allDays * (full * need.full_price + market * need.market_price);
  return {
    extra: most,
    deposit: full * need.full_deposit + market * need.market_deposit,
    cost: contracts + hours * need.hour_price,
  };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  if (Object.keys(design).length !== 2) return [["design", false]];
  const inside = (name, low, high) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (!inside("full", 0, 300) || !inside("market", 0, 300)) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["never_short", m.extra <= need.spare],
    ["deposit", m.deposit <= need.cash],
    ["cost", m.cost <= need.budget],
  ];
}

const [, ...cases] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
for (const line of cases) {
  const need = JSON.parse(line);
  const design = mix(need);
  console.log(JSON.stringify(design));
  console.log(design === null ? "no design" : report(need, design).map(([name, ok]) => `${name}:${ok ? "ok" : "fail"}`).join(" "));
}
