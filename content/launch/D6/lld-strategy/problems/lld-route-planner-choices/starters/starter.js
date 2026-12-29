class Route {
  constructor(name, minutes, rupees, changes) {
    this.name = name;
    this.minutes = minutes;
    this.rupees = rupees;
    this.changes = changes;
  }
}

class RouteChoice {
  pick(routes) {
    throw new Error("write pick in your class");
  }
}

class Fastest extends RouteChoice {
  pick(routes) {
    return null; // TODO
  }
}

class Cheapest extends RouteChoice {
  pick(routes) {
    return null;
  }
}

class FewestChanges extends RouteChoice {
  pick(routes) {
    return null;
  }
}

class Planner {
  constructor(choice) {}
  addRoute(route) {
    return false;
  }

  closeRoute(name) {
    return false;
  }

  setChoice(choice) {}
  best() {
    return "";
  }
}

// ---- The program around your classes. ----
class Within extends RouteChoice {
  constructor(limit) {
    super();
    this.limit = limit;
  }

  pick(routes) {
    const first = routes[0];
    const kept = routes.filter((r) => r.rupees <= this.limit);
    routes.splice(0, routes.length, ...kept);
    return kept.reduce((best, r) => (r.minutes < best.minutes ? r : best), kept[0] ?? first);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const planner = new Planner(new Fastest());
for (const row of rows.slice(1)) {
  const [name, a, b, c, d] = row.trim().split(" ");
  if (name === "add") out.push(planner.addRoute(new Route(a, Number(b), Number(c), Number(d))) ? "added" : "taken");
  else if (name === "close") out.push(planner.closeRoute(a) ? "closed" : "unknown");
  else if (name === "fastest") planner.setChoice(new Fastest());
  else if (name === "cheapest") planner.setChoice(new Cheapest());
  else if (name === "fewest") planner.setChoice(new FewestChanges());
  else if (name === "within") planner.setChoice(new Within(Number(a)));
  else out.push(planner.best());
}

console.log(out.join("\n"));
