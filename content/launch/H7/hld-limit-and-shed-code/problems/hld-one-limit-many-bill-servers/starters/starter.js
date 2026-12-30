class Server {
  constructor(number, n, limit, window) {
    // TODO: the settings, and what this server knows
  }

  allow(now) {
    return true;
  }

  report(now) {
    return null;
  }

  learn(now, reports) {
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [n, limit, window] = lines[1].split(" ").map(Number);
  const servers = Array.from({ length: n }, (_, i) => new Server(i, n, limit, window));
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, ...words] = line.split(" ");
    const [now, ...present] = words.map(Number);
    if (kind === "pay") {
      const [number] = present;
      out.push(`${number} ${servers[number].allow(now) ? "sent" : "refused"}`);
    } else {
      const reports = present.map((i) => [i, servers[i].report(now)]);
      for (const i of present) servers[i].learn(now, [...reports]);
    }
  }

  console.log(out.join("\n"));
}

main();
