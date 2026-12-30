class Orders {
  constructor(wait, limit) {
    // TODO: keep the settings and what must be remembered
  }

  event(now, id, order, kind, at) {
    return "taken";
  }

  status(order) {
    return { status: "none", refund: "no", refused: [] };
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const orders = new Orders(...lines[1].split(" ").map(Number));
  const out = [];
  for (const line of lines.slice(2)) {
    const [word, ...rest] = line.split(" ");
    if (word === "event") {
      const [now, id, order, kind, at] = rest;
      out.push(`${id} ${orders.event(Number(now), Number(id), Number(order), kind, Number(at))}`);
    } else {
      const { status, refund, refused } = orders.status(Number(rest[0]));
      out.push(`order ${rest[0]} ${status} ${refund} ${refused.join(" ") || "-"}`);
    }
  }

  console.log(out.join("\n"));
}

main();
