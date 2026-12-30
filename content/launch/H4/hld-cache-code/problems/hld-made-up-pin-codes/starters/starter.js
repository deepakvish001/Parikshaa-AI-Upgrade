/** Given: the 3 bits that belong to a PIN code; some may be the same. */
function spots(pin, size) {
  return [pin % size, Math.floor(pin / 7) % size, ((pin % 1000) * 13) % size];
}

class PinDesk {
  constructor(pins, size, life, limit, find) {
    // TODO: the bits, the marks and the settings; find(pin) asks the database
  }

  look(now, pin) {
    return null;
  }

  opened(pin) {
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [size, life, limit] = lines[1].split(" ").map(Number);
  const rows = lines.slice(2).map((line) => line.split(" "));
  const offices = new Map(rows.filter(([kind]) => kind === "have").map(([, pin, office]) => [Number(pin), office]));
  let asked = 0;
  const find = (pin) => {
    asked += 1;
    return offices.get(pin) ?? null;
  };

  const desk = new PinDesk([...offices.keys()], size, life, limit, find);
  const out = [];
  for (const [kind, now, word, name] of rows) {
    if (kind === "have") continue;
    const pin = Number(word);
    if (kind === "open") {
      offices.set(pin, name);
      desk.opened(pin);
    } else if (kind === "close") {
      offices.delete(pin);
    } else {
      asked = 0;
      const office = desk.look(Number(now), pin);
      out.push(`${pin} ${office ?? "unknown"} ${asked}`);
    }
  }

  console.log(out.join("\n"));
}

main();
