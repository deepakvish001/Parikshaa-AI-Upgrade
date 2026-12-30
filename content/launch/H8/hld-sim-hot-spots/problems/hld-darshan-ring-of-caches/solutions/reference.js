/** The design to rent as { nodes, points, local }, or null when no design holds every need. */
function plan(need) {
  for (let nodes = 2; nodes <= 12; nodes++) {
    const left = need.budget - nodes * need.node_price;
    if (left < 0) break;
    // A bigger local layer never makes a node busier, so all the money left goes there.
    const local = Math.min(20, Math.floor(left / (need.apps * need.local_price)));
    for (let points = 1; points <= Math.min(40, Math.floor(need.max_points / nodes)); points++) {
      const design = { nodes, points, local };
      if (busiest(need, design) * 100 > 70 * need.node_rps) continue; // the quick look first: most designs end here
      if (report(need, design).every(([, ok]) => ok)) return design;
    }
  }
  return null;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** The place of number x on the ring, 0 to 10006. */
function spot(x) {
  return (x * x * 31 + x * 97 + 13) % 10007;
}

/** The reads a second of the busiest node, with node `down` out of the ring. */
function busiest(need, { nodes, points, local }, down = null) {
  const ring = new Map(); // place -> node
  for (let node = 0; node < nodes; node++) {
    if (node === down) continue;
    for (let point = 0; point < points; point++) {
      const place = spot((node + 1) * 1009 + point * 97);
      if (!ring.has(place)) ring.set(place, node); // the smaller node came first
    }
  }
  const places = [...ring.keys()].sort((x, y) => x - y);
  const load = Array(nodes).fill(0);
  const refresh = Math.ceil(need.apps / need.ttl_s); // reads a second of an item in the local layer
  for (const [rank, [id, rps]] of need.items.entries()) {
    const at = spot(id);
    const owner = ring.get(places.find((place) => place >= at) ?? places[0]);
    load[owner] += rank < local ? Math.min(rps, refresh) : rps;
  }
  return Math.max(...load);
}

/** The busiest node on a normal evening, and the busiest one after the worst single failure. */
function simulate(need, design) {
  const { nodes, points, local } = design;
  // null: with one node, nobody is left
  const worst = nodes > 1 ? Math.max(...Array.from({ length: nodes }, (_, down) => busiest(need, design, down))) : null;
  const cost = nodes * need.node_price + need.apps * local * need.local_price;
  return { busiest: busiest(need, design), worst, table: nodes * points, cost };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  if (Object.keys(design).length !== 3) return [["design", false]];
  const inside = (name, low, high) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (!inside("nodes", 1, 12) || !inside("points", 1, 40) || !inside("local", 0, 20)) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["load", m.busiest * 100 <= 70 * need.node_rps],
    ["one_down", m.worst !== null && m.worst * 100 <= 95 * need.node_rps],
    ["table", m.table <= need.max_points],
    ["cost", m.cost <= need.budget],
  ];
}

const [, ...cases] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
for (const line of cases) {
  const need = JSON.parse(line);
  const design = plan(need);
  console.log(JSON.stringify(design).replace(/[:,]/g, "$& "));
  console.log(design === null ? "no design" : report(need, design).map(([name, ok]) => `${name}:${ok ? "ok" : "fail"}`).join(" "));
}
