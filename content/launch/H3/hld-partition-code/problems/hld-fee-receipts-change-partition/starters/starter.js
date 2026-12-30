/** The hash of the statement: a number from 0 to 9940. */
function code(key) {
  let h = 0;
  for (const c of key) h = (h + c.charCodeAt(0)) ** 3 % 9941;
  return h;
}

class Partitions {
  constructor(count) {
    // TODO: the count, and what is stored
  }

  put(key) {
    return 0;
  }

  resize(count) {
    return [];
  }

  loads() {
    return [];
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const store = new Partitions(Number(lines[1]));
  const keys = new Set();
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, word] = line.split(" ");
    if (kind === "put") {
      keys.add(word);
      out.push(`${word} ${store.put(word)}`);
    } else if (kind === "resize") {
      const moves = store.resize(Number(word));
      for (const [key, from, to] of moves) out.push(`${key} ${from} -> ${to}`);
      out.push(`moved ${moves.length} of ${keys.size}`);
    } else {
      out.push(["loads", ...store.loads()].join(" "));
    }
  }

  console.log(out.join("\n"));
}

main();
