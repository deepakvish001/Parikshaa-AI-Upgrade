class Stock {
  constructor(total, k, keep, pace) {
    // TODO: the buckets, the holds, and who has paid
  }

  hold(now, buyer) {
    return "held";
  }

  pay(now, buyer) {
    return "no hold";
  }

  cancel(now, buyer) {
    return "no hold";
  }

  free(now) {
    return [];
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const stock = new Stock(...lines[1].split(" ").map(Number));
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, ...rest] = line.split(" ");
    const [now, buyer] = rest.map(Number);
    if (kind === "free") out.push(["free", ...stock.free(now)].join(" "));
    else if (kind === "hold") out.push(`${buyer} ${stock.hold(now, buyer)}`);
    else if (kind === "pay") out.push(`${buyer} ${stock.pay(now, buyer)}`);
    else out.push(`${buyer} ${stock.cancel(now, buyer)}`);
  }

  console.log(out.join("\n"));
}

main();
