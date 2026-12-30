class Weighted {
  constructor(servers) {
    // TODO: the weights, and a score for each server
  }

  pick() {
    return null;
  }

  change(name, weight) {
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
