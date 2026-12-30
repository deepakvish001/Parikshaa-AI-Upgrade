/** The hash of the statement: a position from 0 to size - 1. */
function spot(text, size) {
  let h = 0;
  for (const c of text) h = (h + c.charCodeAt(0)) ** 3 % size;
  return h;
}

class Balancer {
  constructor(size, points, extra) {
    // TODO: the settings, no servers, no buses
  }

  up(name) {
  }

  connect(bus) {
    return "nobody";
  }

  close(bus) {
  }

  down(name) {
    return [];
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const balancer = new Balancer(...lines[1].split(" ").map(Number));
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, word] = line.split(" ");
    if (kind === "up") {
      balancer.up(word);
    } else if (kind === "connect") {
      out.push(`${word} ${balancer.connect(word)}`);
    } else if (kind === "close") {
      balancer.close(word);
    } else {
      const moves = balancer.down(word);
      for (const [bus, server] of moves) out.push(`${bus} -> ${server}`);
      out.push(`moved ${moves.length}`);
    }
  }

  console.log(out.join("\n"));
}

main();
