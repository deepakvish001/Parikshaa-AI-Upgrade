// A fare has of(km). A maker is a function: maker(parts) returns a new fare, and parts has get(name).
// A wrapper is a function: wrapper(fare) returns a fare around it.
class OneBuild {
  #makers;
  #wrappers;
  #made = new Map();
  constructor(makers, wrappers) {
    this.#makers = makers;
    this.#wrappers = wrappers;
  }
  get(name) {
    if (!this.#made.has(name)) {
      let fare = this.#makers.get(name)(this);
      for (const wrapper of this.#wrappers.get(name) || []) fare = wrapper(fare);
      this.#made.set(name, fare);
    }
    return this.#made.get(name);
  }
}

class Wiring {
  #makers = new Map();
  #wrappers = new Map();
  provide(name, maker) {
    this.#makers.set(name, maker);
  }
  wrap(name, wrapper) {
    if (!this.#wrappers.has(name)) this.#wrappers.set(name, []);
    this.#wrappers.get(name).push(wrapper);
  }
  replace(name, maker) {
    const copy = new Wiring();
    copy.#makers = new Map(this.#makers).set(name, maker);
    copy.#wrappers = new Map([...this.#wrappers].map(([part, all]) => [part, [...all]]));
    copy.#wrappers.delete(name);
    return copy;
  }
  build(name) {
    return new OneBuild(this.#makers, this.#wrappers).get(name);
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
