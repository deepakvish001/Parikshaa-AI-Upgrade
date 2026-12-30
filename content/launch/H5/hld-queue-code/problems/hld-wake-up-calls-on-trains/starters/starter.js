class WakeCalls {
  constructor() {
    // TODO: how will you find the earliest call, and forget a replaced one?
  }

  book(now, seat, at) {
  }

  cancel(now, seat) {
    return false;
  }

  due(now, limit) {
    return [];
  }

  wait(now) {
    return null;
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const calls = new WakeCalls();
  const out = [];
  for (const line of lines.slice(1)) {
    const [kind, time, x, at] = line.split(" ");
    const now = Number(time);
    if (kind === "book") calls.book(now, x, Number(at));
    else if (kind === "cancel") out.push(calls.cancel(now, x) ? "cancelled" : "no booking");
    else if (kind === "due") out.push(`call ${calls.due(now, Number(x)).join(" ") || "-"}`);
    else out.push(`sleep ${calls.wait(now) ?? "-"}`);
  }

  console.log(out.join("\n"));
}

main();
