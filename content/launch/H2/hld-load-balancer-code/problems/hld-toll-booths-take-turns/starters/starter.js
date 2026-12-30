class Booths {
  constructor() {
    // TODO: the row, and where the turn stands
  }

  open(name) {
  }

  close(name) {
  }

  send() {
    return null;
  }
}

// ---- The program around your class. ----
function main() {
  const [, ...lines] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const booths = new Booths();
  const out = [];
  for (const line of lines) {
    const [word, name] = line.split(" ");
    if (word === "open") booths.open(name);
    else if (word === "close") booths.close(name);
    else out.push(booths.send() ?? "wait");
  }

  console.log(out.join("\n"));
}

main();
