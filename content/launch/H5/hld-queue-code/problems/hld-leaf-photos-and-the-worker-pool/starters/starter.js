class LeafDesk {
  constructor(step, per, low, high, rest) {
    // TODO: the settings, the pool and the photos
  }

  add(now, name, urgency) {
  }

  done(now, name) {
  }

  crash(now, name) {
  }

  tick(now) {
    return { size: 0, names: [] };
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const desk = new LeafDesk(...lines[1].split(" ").map(Number));
  const held = [];
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, time, x, urgency] = line.split(" ");
    const now = Number(time);
    if (kind === "add") {
      desk.add(now, x, Number(urgency));
    } else if (kind === "tick") {
      const { size, names } = desk.tick(now);
      held.push(...names);
      out.push(`${size} ${names.join(" ") || "-"}`);
    } else if (Number(x) <= held.length) {
      const [name] = held.splice(Number(x) - 1, 1);
      if (kind === "done") desk.done(now, name);
      else desk.crash(now, name);
    }
  }

  console.log(out.join("\n"));
}

main();
