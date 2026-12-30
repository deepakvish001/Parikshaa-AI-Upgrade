class Breaker {
  constructor(limit, rest, probes) {
    // TODO: the settings, and the state it starts in
  }

  allow(now) {
    return true;
  }

  done(now, ok, token) {
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const breaker = new Breaker(...lines[1].split(" ").map(Number));
  const tokens = new Map();
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, now, name] = line.split(" ");
    if (kind === "ask") {
      const token = breaker.allow(Number(now));
      if (token) tokens.set(name, token);
      out.push(`${name} ${token ? "sent" : "refused"}`);
    } else if (tokens.has(name)) {
      const token = tokens.get(name);
      tokens.delete(name);
      breaker.done(Number(now), kind === "ok", token);
    }
  }

  console.log(out.join("\n"));
}

main();
