class Limit {
  constructor(limit, window) {
    // TODO: the settings, and what you keep for each shop
  }

  ask(shop, now) {
    return true;
  }

  left(shop, now) {
    return 0;
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const limit = new Limit(...lines[1].split(" ").map(Number));
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, now, shop] = line.split(" ");
    if (kind === "ask") out.push(`${shop} ${limit.ask(shop, Number(now)) ? "served" : "refused"}`);
    else out.push(`${shop} left ${limit.left(shop, Number(now))}`);
  }

  console.log(out.join("\n"));
}

main();
