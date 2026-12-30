class ScoreSheet {
  constructor() {
    // TODO: the versions of each player, and the open readers
  }

  save(changes) {
  }

  open() {
    return 0;
  }

  read(ticket, player) {
    return null;
  }

  close(ticket) {
  }

  kept(player) {
    return [];
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const sheet = new ScoreSheet();
  const tickets = new Map();
  const out = [];
  for (const line of lines.slice(1)) {
    const [kind, ...words] = line.split(" ");
    const [name, player] = words;
    if (kind === "save") {
      const pairs = words.map((word) => word.split("="));
      sheet.save(pairs.map(([who, score]) => ({ player: who, score: Number(score) })));
    } else if (kind === "open") {
      tickets.set(name, sheet.open());
    } else if (kind === "read") {
      out.push(sheet.read(tickets.get(name), player) ?? "none");
    } else if (kind === "close") {
      sheet.close(tickets.get(name));
      tickets.delete(name);
    } else {
      out.push(`${name} ${sheet.kept(name).map(({ number, score }) => `${number}:${score}`).join(" ") || "-"}`);
    }
  }

  console.log(out.join("\n"));
}

main();
