class Matcher {
  constructor(before, after, late) {
    // TODO: the settings, the mark, and the events you still need
  }

  /** The names of the partners, or null for a refused event. */
  add(kind, time, phone, name) {
    return [];
  }

  held() {
    return 0;
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const matcher = new Matcher(...lines[1].split(" ").map(Number));
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, time, phone, name] = line.split(" ");
    const partners = matcher.add(kind, Number(time), phone, name);
    out.push(partners === null ? `${name} late` : `${name} pairs ${partners.join(" ") || "-"} held ${matcher.held()}`);
  }

  console.log(out.join("\n"));
}

main();
