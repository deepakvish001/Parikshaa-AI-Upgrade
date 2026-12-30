// ---- Given to you: call score(user, server). ----
const scores = new Map(); // each pair is worked out once
function score(user, server) {
  const words = `${user}/${server}`;
  if (!scores.has(words)) {
    let h = 0;
    for (const character of words) h = (h + character.charCodeAt(0)) ** 2 % 1000003;
    scores.set(words, h);
  }

  return scores.get(words);
}

class Sticky {
  constructor() {
    // TODO: the servers that are up, and the known users
  }

  visit(user) {
    return null;
  }

  up(server) {
    return [];
  }

  down(server) {
    return [];
  }
}

// ---- The program around your class. ----
function main() {
  const [, ...lines] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const sticky = new Sticky();
  const out = lines.map((line) => {
    const [word, name] = line.split(" ");
    if (word === "visit") return sticky.visit(name) ?? "none";
    const moved = word === "up" ? sticky.up(name) : sticky.down(name);
    return `moved ${moved.length > 0 ? moved.join(" ") : "nobody"}`;
  });

  console.log(out.join("\n"));
}

main();
