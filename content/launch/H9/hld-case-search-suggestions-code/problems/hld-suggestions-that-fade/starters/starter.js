class Suggestions {
  constructor(k, keep, period, spellings) {
    // TODO: the settings, the counts, the lists
  }

  searched(now, spelling) {
  }

  block(phrase) {
  }

  unblock(phrase) {
  }

  build(now) {
  }

  suggest(prefix) {
    return [];
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [k, keep, period, m] = lines[1].split(" ").map(Number);
  const spellings = new Map();
  for (const line of lines.slice(2, 2 + m)) {
    const words = line.split(" ");
    spellings.set(words[0], words);
  }

  const app = new Suggestions(k, keep, period, spellings);
  const out = [];
  for (const line of lines.slice(2 + m)) {
    const [kind, a, b] = line.split(" ");
    if (kind === "search") app.searched(Number(a), b);
    else if (kind === "block") app.block(a);
    else if (kind === "unblock") app.unblock(a);
    else if (kind === "build") app.build(Number(a));
    else out.push(app.suggest(a).join(" ") || "none");
  }

  console.log(out.join("\n"));
}

main();
