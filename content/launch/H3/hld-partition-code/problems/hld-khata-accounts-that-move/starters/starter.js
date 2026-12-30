/** The hash of the statement: a position from 0 to size - 1. */
function spot(text, size) {
  let h = 0;
  for (const c of text) h = (h + c.charCodeAt(0)) ** 3 % size;
  return h;
}

class Ring {
  constructor(size, points) {
    // TODO: an empty circle, no accounts
  }

  join(name) {
    return [];
  }

  leave(name) {
    return [];
  }

  put(key) {
    return "nobody";
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const ring = new Ring(...lines[1].split(" ").map(Number));
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, word] = line.split(" ");
    if (kind === "put") {
      out.push(`${word} ${ring.put(word)}`);
      continue;
    }

    const moves = kind === "join" ? ring.join(word) : ring.leave(word);
    for (const [key, from, to] of moves) out.push(`${key} ${from} -> ${to}`);
    out.push(`moved ${moves.length}`);
  }

  console.log(out.join("\n"));
}

main();
