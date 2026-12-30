class Train {
  constructor(seats, stops, keep, age) {
    // TODO: the settings, the seats, the tickets, the numbers shown
  }

  hold(now, name, a, b) {
    return null;
  }

  pay(now, name) {
    return false;
  }

  cancel(now, name) {
    return false;
  }

  count(now, a, b) {
    return 0;
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const train = new Train(...lines[1].split(" ").map(Number));
  const out = [];
  for (const line of lines.slice(2)) {
    const [word, at, ...rest] = line.split(" ");
    const now = Number(at);
    const [name] = rest;
    if (word === "hold") {
      const seat = train.hold(now, name, Number(rest[1]), Number(rest[2]));
      out.push(`${name} ${seat === null ? "none" : `seat ${seat}`}`);
    } else if (word === "pay") {
      out.push(`${name} ${train.pay(now, name) ? "paid" : "refund"}`);
    } else if (word === "cancel") {
      out.push(`${name} ${train.cancel(now, name) ? "back" : "nothing"}`);
    } else {
      const [a, b] = rest.map(Number);
      out.push(`${a}-${b} free ${train.count(now, a, b)}`);
    }
  }

  console.log(out.join("\n"));
}

main();
