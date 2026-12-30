class Limiter {
  constructor(low, high, target, keep) {
    // TODO: the settings, and the state it starts in
  }

  start() {
    return true;
  }

  done(token, took) {
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const limiter = new Limiter(...lines[1].split(" ").map(Number));
  const calls = new Map();
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, now, name] = line.split(" ");
    if (kind === "ask") {
      const token = limiter.start();
      if (token) calls.set(name, { token, at: Number(now) });
      out.push(`${name} ${token ? "sent" : "refused"}`);
    } else if (calls.has(name)) {
      const { token, at } = calls.get(name);
      calls.delete(name);
      limiter.done(token, Number(now) - at);
    }
  }

  console.log(out.join("\n"));
}

main();
