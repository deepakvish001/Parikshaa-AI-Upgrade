class Tickets {
  constructor(feeds, size, late) {
    // TODO: what do you keep for each feed, and for each window?
  }

  add(feed, route, time) {
    return true;
  }

  close(feed) {
  }

  /** A list of { start, route, count }. */
  final() {
    return [];
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const tickets = new Tickets(...lines[1].split(" ").map(Number));
  const out = [];
  lines.slice(2).forEach((line, at) => {
    const i = at + 1;
    const [kind, ...w] = line.split(" ");
    const [feed, route, time] = w.map(Number);
    if (kind === "close") tickets.close(feed);
    else if (!tickets.add(feed, route, time)) out.push(`${i} late`);
    for (const { start, route, count } of tickets.final()) out.push(`${i} final ${start} ${route} ${count}`);
  });

  console.log(out.join("\n"));
}

main();
