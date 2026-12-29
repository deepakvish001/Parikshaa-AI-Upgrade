// A fare has of(km). A maker is a function: maker(parts) returns a new fare, and parts has get(name).
// A wrapper is a function: wrapper(fare) returns a fare around it.
class Wiring {
  provide(name, maker) {} // TODO
  wrap(name, wrapper) {}
  replace(name, maker) {
    return new Wiring();
  }

  build(name) {
    return null;
  }
}

// ---- The program around your classes. ----
let made = 0;
const counted = (make) => (parts) => {
  made++;
  return make(parts);
};

const total = (fares) => ({ of: (km) => fares.reduce((sum, fare) => sum + fare.of(km), 0) });
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const wirings = new Map([["main", new Wiring()]]);
for (const row of rows.slice(1)) {
  const [name, w, ...a] = row.trim().split(" ");
  const n = Number(a[a.length - 1]);
  const wiring = wirings.get(w);
  if (name === "rate") wiring.provide(a[0], counted(() => ({ of: (km) => n * km })));
  else if (name === "sum") wiring.provide(a[0], counted((parts) => total(a.slice(2).map((x) => parts.get(x)))));
  else if (name === "plus") wiring.wrap(a[0], (fare) => ({ of: (km) => fare.of(km) + n }));
  else if (name === "cap") wiring.wrap(a[0], (fare) => ({ of: (km) => Math.min(n, fare.of(km)) }));
  else if (name === "fake") wirings.set(a[0], wiring.replace(a[1], counted(() => ({ of: () => n }))));
  else {
    made = 0;
    const fare = wiring.build(a[0]);
    out.push(`${fare ? fare.of(n) : "nothing"} ${made}`);
  }
}

console.log(out.join("\n"));
