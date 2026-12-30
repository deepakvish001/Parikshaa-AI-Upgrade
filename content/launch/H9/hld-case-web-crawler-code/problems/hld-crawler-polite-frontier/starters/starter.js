class Frontier {
  constructor(gap, deep, limit, machine) {
    // TODO: the settings, the queues and the clocks
  }

  add(url, priority, depth) {
    return "queued";
  }

  take(now) {
    return null;
  }

  done(now, url, ok) {
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [gap, deep, limit] = lines[1].split(" ").map(Number);
  const machine = new Map();
  const outside = []; // the pages that are out, the longest first
  const out = [];
  let frontier = null;
  for (const line of lines.slice(2)) {
    const [word, ...rest] = line.split(" ");
    if (word === "host") {
      machine.set(rest[0], rest[1]);
      continue;
    }

    frontier ??= new Frontier(gap, deep, limit, machine);
    if (word === "add") {
      out.push(frontier.add(rest[0], Number(rest[1]), Number(rest[2])));
    } else if (word === "take") {
      const url = frontier.take(Number(rest[0]));
      if (url !== null) outside.push(url);
      out.push(url ?? "-");
    } else if (outside.length > 0) {
      frontier.done(Number(rest[0]), outside.shift(), word === "ok");
    }
  }

  console.log(out.join("\n"));
}

main();
