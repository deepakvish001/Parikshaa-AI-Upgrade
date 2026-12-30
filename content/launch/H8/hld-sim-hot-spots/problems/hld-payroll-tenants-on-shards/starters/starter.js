/** The placement as { kind, shards }, or null when no design holds every need. */
function plan(need) {
  // TODO: work the design out from need
  return { kind: 0, shards: [need.firms.map((_, i) => i)] };
}

// ---- The simulator. The judge runs your design in the same one. ----
/** The pay night and the blocks after a year on every shard, and when the giant's payslips are ready. */
function simulate(need, { kind, shards }) {
  const [, minutes, price] = need.kinds[kind];
  const pieces = shards.filter((shard) => shard.includes(0)).length;
  const piece = Math.ceil(need.firms[0] / pieces);
  const night = [];
  const later = []; // in hundredths of a block
  for (const shard of shards) {
    const small = shard.reduce((sum, firm) => sum + (firm === 0 ? 0 : need.firms[firm]), 0);
    const big = shard.includes(0) ? piece : 0;
    night.push((small + big) * minutes);
    later.push(small * need.grow_small + big * need.grow_giant);
  }

  const merge = pieces > 1 ? pieces * need.merge_min : 0;
  return { night, later, giantMin: piece * minutes + merge, cost: shards.length * price };
}

/** Is this a placement at all: a kind, 1 to 60 lists, the giant somewhere, and every other firm exactly once? */
function placed(need, { kind, shards }) {
  if (!Number.isInteger(kind) || kind < 0 || kind >= need.kinds.length) return false;
  if (!Array.isArray(shards) || shards.length < 1 || shards.length > 60 || !shards.every(Array.isArray)) return false;
  if (shards.some((shard) => new Set(shard).size !== shard.length)) return false;
  const others = shards.flat().filter((firm) => firm !== 0).sort((x, y) => x - y);
  return others.length === need.firms.length - 1 && others.every((firm, i) => firm === i + 1) && shards.some((shard) => shard.includes(0));
}

/** Each need with true when this design holds it. */
function report(need, design) {
  if (Object.keys(design).length !== 2) return [["design", false]];
  if (!placed(need, design)) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["night", Math.max(...m.night) <= need.window_min],
    ["giant", m.giantMin <= need.giant_by],
    ["room", Math.max(...m.later) <= 100 * need.kinds[design.kind][0]],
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
