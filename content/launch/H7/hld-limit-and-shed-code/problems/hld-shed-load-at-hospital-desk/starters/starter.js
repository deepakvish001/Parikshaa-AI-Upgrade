class Desk {
  constructor(size, patience) {
    // TODO: the settings, and the queue
  }

  add(now, name, level) {
    return null;
  }

  take(now) {
    return null;
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const desk = new Desk(...lines[1].split(" ").map(Number));
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, now, name, level] = line.split(" ");
    if (kind === "add") {
      const dropped = desk.add(Number(now), name, Number(level));
      out.push(dropped == null ? "kept all" : `dropped ${dropped}`);
    } else {
      const next = desk.take(Number(now));
      out.push(next == null ? "idle" : `doing ${next}`);
    }
  }

  console.log(out.join("\n"));
}

main();
