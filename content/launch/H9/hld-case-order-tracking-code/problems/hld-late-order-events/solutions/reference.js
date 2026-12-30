class Orders {
  static KINDS = ["placed", "accepted", "cooked", "picked", "delivered", "cancelled"];
  static BEFORE = {
    placed: ["none"],
    accepted: ["placed"],
    cooked: ["accepted"],
    picked: ["cooked"],
    delivered: ["picked"],
    cancelled: ["placed", "accepted", "cooked"],
  };

  constructor(wait, limit) {
    this.wait = wait;
    this.limit = limit;
    this.arrived = new Set();
    this.events = new Map(); // order -> its events in story order
  }

  /** Goes through the events as they happened: the last step, the time of each step, the refused ids. */
  story(order) {
    let last = "none";
    const times = {};
    const refused = [];
    for (const { at, kind, id } of this.events.get(order) ?? []) {
      if (Orders.BEFORE[kind].includes(last)) {
        last = kind;
        times[kind] = at;
      } else {
        refused.push(id);
      }
    }
    return { last, times, refused };
  }

  isClosed(order, now) {
    const { last, times } = this.story(order);
    return (last === "delivered" || last === "cancelled") && now - times[last] >= this.wait;
  }

  event(now, id, order, kind, at) {
    if (this.arrived.has(id)) return "repeat";
    this.arrived.add(id);
    if (this.isClosed(order, now)) return "closed";
    if (!this.events.has(order)) this.events.set(order, []);
    const events = this.events.get(order);
    events.push({ at, kind, id });
    const place = (event) => Orders.KINDS.indexOf(event.kind);
    events.sort((a, b) => a.at - b.at || place(a) - place(b) || a.id - b.id);
    return "taken";
  }

  status(order) {
    const { last, times, refused } = this.story(order);
    let refund = "no";
    if (last === "cancelled") refund = "full";
    else if (last === "delivered" && times.delivered - times.cooked > this.limit) refund = "cold";
    return { status: last, refund, refused };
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
