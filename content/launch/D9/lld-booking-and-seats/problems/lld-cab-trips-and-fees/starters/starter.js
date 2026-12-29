class MatchRule {
  score(distance, trips) {
    throw new Error("write score in your class");
  }
}

class CabService {
  constructor(rule) {} // TODO
  addCab(cab, x, y) {
    return false;
  }

  request(rider, x, y, now) {
    return 0;
  }

  arrive(trip) {
    return false;
  }

  start(trip) {
    return false;
  }

  finish(trip, x, y) {
    return 0;
  }

  cancel(trip, now) {
    return 0;
  }

  giveUp(trip, now) {
    return false;
  }

  show(trip) {
    return "";
  }

  owes(rider) {
    return 0;
  }
}

// ---- The program around your classes. ----
class Near extends MatchRule {
  score(distance, trips) {
    return distance;
  }
}

class Fair extends MatchRule {
  constructor(k) {
    super();
    this.k = k;
  }

  score(distance, trips) {
    return distance + this.k * trips;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const services = [new CabService(new Near())];
let service = services[0];
const word = (ok) => (ok ? "yes" : "no");
for (const row of rows.slice(1)) {
  const [name, first, ...rest] = row.trim().split(" ");
  const [a, b, c] = rest.map(Number);
  const n = Number(first);
  if (name === "near" || name === "fair") {
    service = new CabService(name === "near" ? new Near() : new Fair(n));
    services.push(service);
  } else if (name === "use") service = services[n - 1];
  else if (name === "cab") out.push(word(service.addCab(first, a, b)));
  else if (name === "request") out.push(service.request(first, a, b, c));
  else if (name === "arrive") out.push(word(service.arrive(n)));
  else if (name === "start") out.push(word(service.start(n)));
  else if (name === "finish") out.push(service.finish(n, a, b));
  else if (name === "cancel") out.push(service.cancel(n, a));
  else if (name === "giveup") out.push(word(service.giveUp(n, a)));
  else if (name === "show") out.push(service.show(n));
  else out.push(service.owes(first));
}

console.log(out.join("\n"));
