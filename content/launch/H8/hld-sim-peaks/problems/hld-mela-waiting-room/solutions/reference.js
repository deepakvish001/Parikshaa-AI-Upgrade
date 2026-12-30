/** The waiting room and the servers as { admit, servers }, or null when no design holds every need. */
function plan(need) {
  const people = need.arrivals.reduce((sum, n) => sum + n, 0);
  const slowest = Math.ceil(people / (need.arrivals.length + need.wait_limit)); // with fewer a minute, somebody waits too long
  const fastest = Math.min(2000, Math.max(...need.arrivals)); // with more, the line is empty all the same
  let best = null;
  for (let admit = slowest; admit <= fastest; admit++) {
    const rush = simulate(need, { admit, servers: 1 });
    if (rush.wait > need.wait_limit || rush.inside > need.inside_max) continue;
    const servers = Math.ceil((rush.load * 100) / (80 * need.server_rpm));
    if (best === null || servers < best.servers) best = { admit, servers };
  }
  return best === null || best.servers > 500 || best.servers * need.price > need.budget ? null : best;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** The rush with this waiting room: the longest wait, the most people inside, the highest load of a minute. */
function simulate(need, { admit, servers }) {
  const line = []; // [minute they came, how many are left]
  const went = []; // how many went in during each minute
  let [waiting, inside, longest, mostInside, load] = [0, 0, 0, 0, 0];
  for (let minute = 0; minute < need.arrivals.length || waiting > 0; minute++) {
    if (need.arrivals[minute] > 0) {
      line.push([minute, need.arrivals[minute]]);
      waiting += need.arrivals[minute];
    }
    let go = Math.min(admit, waiting);
    waiting -= go;
    went.push(go);
    inside += go - (minute >= need.stay ? went[minute - need.stay] : 0);
    while (go > 0) {
      const first = line[0];
      longest = Math.max(longest, minute - first[0]);
      const take = Math.min(go, first[1]);
      first[1] -= take;
      go -= take;
      if (first[1] === 0) line.shift();
    }
    mostInside = Math.max(mostInside, inside);
    load = Math.max(load, inside * need.inside_calls + waiting * need.wait_calls);
  }
  return { wait: longest, inside: mostInside, load, cost: servers * need.price };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  if (Object.keys(design).length !== 2) return [["design", false]];
  const inside = (name, low, high) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (!inside("admit", 1, 2000) || !inside("servers", 1, 500)) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["wait", m.wait <= need.wait_limit],
    ["inside", m.inside <= need.inside_max],
    ["servers", m.load * 100 <= 80 * design.servers * need.server_rpm],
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
