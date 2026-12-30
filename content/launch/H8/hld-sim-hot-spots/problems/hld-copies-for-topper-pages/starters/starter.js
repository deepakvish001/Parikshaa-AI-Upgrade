/** The design to rent as { nodes, hot, copies }, or null when no design holds every need. */
function plan(need) {
  // TODO: work the design out from need
  return { nodes: 1, hot: 0, copies: 1 };
}

// ---- The simulator. The judge runs your design in the same one. ----
/** The load and the memory of every node at the peak, with this design. */
function simulate(need, { nodes, hot, copies }) {
  const load = Array(nodes).fill(0);
  const memory = Array(nodes).fill(0);
  for (const [place, [id, rps, mb]] of need.pages.entries()) {
    const own = place < hot ? copies : 1;
    const share = Math.ceil(rps / own);
    for (let k = 0; k < own; k++) {
      const node = (id + k) % nodes;
      load[node] += share;
      memory[node] += mb;
    }
  }

  const correctMs = (hot > 0 ? copies : 1) * need.write_ms;
  const cost = nodes * need.node_price + hot * (copies - 1) * need.copy_price;
  return { load, memory, correctMs, cost };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  if (Object.keys(design).length !== 3) return [["design", false]];
  const inside = (name, low, high) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (!inside("nodes", 1, 24) || !inside("hot", 0, need.pages.length) || !inside("copies", 1, Math.min(12, design.nodes))) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["load", Math.max(...m.load) * 100 <= 75 * need.node_rps],
    ["memory", Math.max(...m.memory) <= need.node_mb],
    ["fresh", m.correctMs <= need.fresh_ms],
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
