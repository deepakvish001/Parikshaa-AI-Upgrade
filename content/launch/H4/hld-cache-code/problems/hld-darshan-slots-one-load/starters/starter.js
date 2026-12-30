class SlotDesk {
  constructor(start, keep) {
    // TODO: start is a function, start(day) gives the load's number
  }

  ask(now, caller, day) {
    return null;
  }

  loaded(now, load, slots) {
    return [];
  }

  booked(now, day) {
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const out = [];
  const replied = [null]; // replied[n]: has load n a reply?
  const start = (day) => {
    out.push(`load ${replied.length} ${day}`);
    return replied.push(false) - 1;
  };

  const desk = new SlotDesk(start, Number(lines[1]));
  for (const line of lines.slice(2)) {
    const [kind, time, ...rest] = line.split(" ");
    const now = Number(time);
    if (kind === "ask") {
      const [caller, day] = rest;
      out.push(`${caller} ${desk.ask(now, caller, day) ?? "waits"}`);
    } else if (kind === "booked") {
      desk.booked(now, rest[0]);
    } else {
      const load = Number(rest[0]);
      if (replied[load] !== false) continue;
      replied[load] = true;
      const slots = kind === "answer" ? Number(rest[1]) : null;
      for (const caller of desk.loaded(now, load, slots)) out.push(`${caller} ${slots ?? "sorry"}`);
    }
  }

  console.log(out.join("\n"));
}

main();
