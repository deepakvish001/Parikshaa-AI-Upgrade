/** For each partition the name of its worker from now on. */
function share(old, workers) {
  // TODO: a balanced list with the fewest moves
  return [...old];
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
