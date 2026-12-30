/** The placement as { kind, shards }, or null when no design holds every need. */
function plan(need) {
  const giant = need.firms[0];
  for (const [kind, [blocks, minutes, price]] of need.kinds.entries()) {
    const most = Math.min(60, Math.floor(need.budget / price));
    const tonight = Math.floor(need.window_min / minutes);
    // Free blocks for small firms, counted as they are today, on a shard without the giant.
    const plain = Math.min(tonight, Math.floor((100 * blocks) / need.grow_small));
    for (let pieces = 1; pieces <= most; pieces++) {
      const piece = Math.ceil(giant / pieces);
      const merge = pieces > 1 ? pieces * need.merge_min : 0;
      if (piece * minutes + merge > need.giant_by) continue;
      const beside = Math.min(tonight - piece, Math.floor((100 * blocks - piece * need.grow_giant) / need.grow_small));
      if (beside < 0) continue;
      const shards = pack(need.firms, Array(most).fill(plain).fill(beside, 0, pieces), pieces);
      if (shards !== null) return { kind, shards };
    }
  }
  return null;
}

/** The small firms, biggest first, each on the first shard with room for it. Each size divides the next, so it does not matter which shard a firm takes. */
function pack(firms, free, pieces) {
  const shards = free.map((_, i) => (i < pieces ? [0] : []));
  const small = [...firms.keys()].slice(1).sort((x, y) => firms[y] - firms[x]);
  for (const firm of small) {
    const i = free.findIndex((blocks) => blocks >= firms[firm]);
    if (i < 0) return null;
    free[i] -= firms[firm];
    shards[i].push(firm);
  }
  return shards.filter((shard) => shard.length > 0);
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
