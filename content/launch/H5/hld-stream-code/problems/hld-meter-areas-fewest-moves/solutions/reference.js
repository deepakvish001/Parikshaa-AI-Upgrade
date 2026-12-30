/** For each partition the name of its worker from now on. */
function share(old, workers) {
  const held = new Map(workers.map((w) => [w, 0]));
  for (const w of old) if (held.has(w)) held.set(w, held.get(w) + 1);

  // Who holds the most now gets one of the larger counts.
  const byHeld = [...workers].sort((a, b) => held.get(b) - held.get(a));
  const small = Math.floor(old.length / workers.length);
  const larger = old.length % workers.length;
  const room = new Map(byHeld.map((w, i) => [w, small + (i < larger ? 1 : 0)]));

  const homeless = [];
  const shared = old.map((w, p) => {
    if (room.get(w) > 0) {
      room.set(w, room.get(w) - 1);
      return w;
    }
    homeless.push(p);
    return null;
  });

  for (const [w, free] of room) for (const p of homeless.splice(0, free)) shared[p] = w;
  return shared;
}

// ---- The program around your function. ----
function main() {
  const [, ...lines] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const out = [];
  for (const line of lines) {
    const [workers, right] = line.split(" | ").map((side) => side.split(" "));
    const old = right.map((w) => (w === "-" ? null : w));
    const shared = share([...old], [...workers]);
    if (shared.length !== old.length || !shared.every((w) => workers.includes(w))) {
      out.push("not a sharing");
      continue;
    }
    const moves = shared.filter((w, p) => w !== old[p]).length;
    const counts = workers.map((w) => shared.filter((x) => x === w).length).sort((a, b) => b - a);
    out.push(`moves ${moves} counts ${counts.join(" ")}`);
  }
  console.log(out.join("\n"));
}

main();
