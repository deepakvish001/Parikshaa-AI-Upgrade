class TollIds {
  constructor(epoch, boothBits, seqBits, booth, slip) {
    // TODO: the settings, and what the booth remembers
  }

  make(now) {
    return 0n;
  }
}

// ---- The program around your class. ----
function main() {
  const [, settings, ...lines] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [epoch, boothBits, seqBits, slip] = settings.split(" ").map(BigInt);
  const booths = new Map();
  const out = [];
  for (const line of lines) {
    const [booth, now] = line.split(" ").map(BigInt);
    if (!booths.has(booth)) booths.set(booth, new TollIds(epoch, boothBits, seqBits, booth, slip));
    const answer = booths.get(booth).make(now);
    out.push(answer >= 0 ? `${answer}` : `wait ${-answer}`);
  }

  console.log(out.join("\n"));
}

main();
