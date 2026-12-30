class Healthy {
  constructor(names, n, m) {
    Object.assign(this, { n, m, turn: 0 });
    // against: answers in a row that speak against the server's state
    this.servers = names.map((name) => ({ name, inside: true, against: 0 }));
  }

  check(name, ok) {
    const server = this.servers.find((s) => s.name === name);
    if (ok === server.inside) {
      server.against = 0;
      return;
    }
    server.against += 1;
    if (server.against === (server.inside ? this.n : this.m)) {
      server.inside = !server.inside;
      server.against = 0;
    }
  }

  pick() {
    const { servers } = this;
    const nobody = !servers.some((s) => s.inside);
    let place = this.turn;
    while (!nobody && !servers[place].inside) place = (place + 1) % servers.length;
    this.turn = (place + 1) % servers.length;
    return servers[place].name;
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
