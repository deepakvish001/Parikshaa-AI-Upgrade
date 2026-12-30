class Retrier {
  constructor(first, cap, tries) {
    // TODO: the settings, the waiting cards and the parked ones
  }

  add(now, name) {
  }

  take(now) {
    return null;
  }

  result(now, name, what) {
  }

  parked() {
    return [];
  }

  again(now) {
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const retrier = new Retrier(...lines[1].split(" ").map(Number));
  const taken = [];
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, time, card] = line.split(" ");
    const now = Number(time);
    if (kind === "add") {
      retrier.add(now, card);
    } else if (kind === "take") {
      const name = retrier.take(now);
      if (name) taken.push(name);
      out.push(`try ${name || "-"}`);
    } else if (kind === "parked") {
      out.push(`parked ${retrier.parked().join(" ") || "-"}`);
    } else if (kind === "again") {
      retrier.again(now);
    } else if (taken.length > 0) {
      retrier.result(now, taken.shift(), kind);
    }
  }

  console.log(out.join("\n"));
}

main();
