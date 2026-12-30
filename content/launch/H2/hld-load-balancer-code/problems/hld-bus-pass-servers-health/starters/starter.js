class Healthy {
  constructor(names, n, m) {
    // TODO: the turn, and what you know of each server
  }

  check(name, ok) {
  }

  pick() {
    return null;
  }
}

// ---- The program around your class. ----
function main() {
  const [, first, ...lines] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [n, m, ...names] = first.split(" ");
  const servers = new Healthy(names, Number(n), Number(m));
  const out = [];
  for (const line of lines) {
    const [word, name] = line.split(" ");
    if (word === "pass") out.push(servers.pick());
    else servers.check(name, word === "good");
  }

  console.log(out.join("\n"));
}

main();
