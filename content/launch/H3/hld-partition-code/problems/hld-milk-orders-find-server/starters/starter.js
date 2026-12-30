/** The hash of the statement: a position from 0 to size - 1. */
function spot(text, size) {
  let h = 0;
  for (const c of text) h = (h + c.charCodeAt(0)) ** 3 % size;
  return h;
}

class Ring {
  constructor(size, servers) {
    // TODO: put the points of all servers on the circle
  }

  owner(key) {
    return "nobody";
  }

  share(name) {
    return 0;
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [size, n] = lines[1].split(" ").map(Number);
  const servers = lines.slice(2, 2 + n).map((line) => {
    const [name, points] = line.split(" ");
    return [name, Number(points)];
  });

  const ring = new Ring(size, servers);
  const out = [];
  for (const line of lines.slice(2 + n)) {
    const [kind, word] = line.split(" ");
    out.push(kind === "find" ? `${word} ${ring.owner(word)}` : `${word} holds ${ring.share(word)}`);
  }

  console.log(out.join("\n"));
}

main();
