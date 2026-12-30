class Weighted {
  constructor(servers) {
    this.servers = servers.map(([name, weight]) => ({ name, weight, score: 0 }));
  }

  pick() {
    const total = this.servers.reduce((sum, server) => sum + server.weight, 0);
    if (total === 0) return null;
    let best = this.servers[0];
    for (const server of this.servers) {
      server.score += server.weight;
      if (server.score > best.score) best = server;
    }
    best.score -= total;
    return best.name;
  }

  change(name, weight) {
    this.servers.find((server) => server.name === name).weight = weight;
    for (const server of this.servers) server.score = 0;
  }
}

// ---- The program around your class. ----
function main() {
  const [, first, ...lines] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const words = first.split(" ");
  const servers = [];
  for (let i = 0; i < words.length; i += 2) servers.push([words[i], Number(words[i + 1])]);
  const balancer = new Weighted(servers);
  const out = [];
  for (const line of lines) {
    const [word, a, b] = line.split(" ");
    if (word === "weight") balancer.change(a, Number(b));
    else out.push(Array.from({ length: Number(a) }, () => balancer.pick() ?? "none").join(" "));
  }
  console.log(out.join("\n"));
}

main();
