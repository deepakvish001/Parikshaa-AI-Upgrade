class Buckets {
  constructor(size, tokens, seconds) {
    // TODO: the settings, and what you keep for each student
  }

  ask(user, now, cost) {
    return 0;
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const buckets = new Buckets(...lines[1].split(" ").map(Number));
  const out = [];
  for (const line of lines.slice(2)) {
    const [, now, user, cost] = line.split(" ");
    const wait = buckets.ask(user, Number(now), Number(cost));
    out.push(`${user} ${wait === 0 ? "served" : `wait ${wait}`}`);
  }

  console.log(out.join("\n"));
}

main();
