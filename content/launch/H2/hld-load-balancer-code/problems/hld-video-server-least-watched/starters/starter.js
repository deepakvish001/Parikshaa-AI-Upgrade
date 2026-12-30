class LeastBusy {
  constructor(names, limit) {
    // TODO: the servers, and the lessons that still run
  }

  start(now, minutes) {
    return null;
  }
}

// ---- The program around your class. ----
function main() {
  const [, first, ...lines] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [limit, ...names] = first.split(" ");
  const balancer = new LeastBusy(names, Number(limit));
  const out = lines.map((line) => {
    const [now, minutes] = line.split(" ").map(Number);
    return balancer.start(now, minutes) ?? "full";
  });

  console.log(out.join("\n"));
}

main();
