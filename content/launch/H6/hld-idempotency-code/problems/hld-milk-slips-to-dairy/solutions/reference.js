class Centre {
  constructor(disk) {
    this.disk = disk;
  }

  record(slip, farmer, litres) {
    if (this.disk.get(`seen ${slip}`)) return;
    this.disk.save({
      [`seen ${slip}`]: 1,
      [`total ${farmer}`]: this.total(farmer) + litres,
      waiting: [...this.waiting(), [slip, farmer, litres]],
    });
  }

  waiting() {
    return this.disk.get("waiting") ?? [];
  }

  receipt(slip) {
    this.disk.save({ waiting: this.waiting().filter(([name]) => name !== slip) });
  }

  total(farmer) {
    return this.disk.get(`total ${farmer}`) ?? 0;
  }
}

class Office {
  constructor(disk) {
    this.disk = disk;
  }

  receive(slip, farmer, litres) {
    if (this.disk.get(`got ${slip}`)) return;
    this.disk.save({ [`got ${slip}`]: 1, [`total ${farmer}`]: this.total(farmer) + litres });
  }

  total(farmer) {
    return this.disk.get(`total ${farmer}`) ?? 0;
  }
}

// ---- The program around your classes. ----
class Crash extends Error {}

class Disk {
  constructor() {
    this.values = new Map();
    this.plan = "";
  }

  get(name) {
    return JSON.parse(this.values.get(name) ?? "null");
  }

  save(values) {
    const { plan } = this;
    this.plan = "";
    if (plan === "before") throw new Crash();
    for (const [name, value] of Object.entries(values)) this.values.set(name, JSON.stringify(value));
    if (plan) throw new Crash();
  }
}

/** One server: its disk, its present object, and the crash that waits for it. */
class Side {
  constructor(Made) {
    Object.assign(this, { Made, disk: new Disk(), when: "", k: 0 }); // k is 0 when no crash waits
    this.now = new Made(this.disk);
  }

  /** True when the call came to its end without a crash. */
  call(method, ...args) {
    if (this.k > 0) {
      this.k -= 1;
      if (this.k === 0) this.disk.plan = this.when;
    }
    try {
      this.now[method](...args);
      if (this.disk.plan) throw new Crash();
      return true;
    } catch (e) {
      if (!(e instanceof Crash)) throw e;
      this.disk.plan = "";
      this.now = new this.Made(this.disk);
      return false;
    }
  }
}

function main() {
  const [, ...lines] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const centre = new Side(Centre);
  const office = new Side(Office);
  const times = { x: 0, 2: 2 };
  let late = [];
  const arrive = (slip, back) => {
    if (office.call("receive", ...slip) && back) centre.call("receipt", slip[0]);
  };
  const out = [];
  for (const line of lines) {
    const [kind, ...w] = line.split(" ");
    if (kind === "milk") {
      const slip = [w[0], w[1], Number(w[2])];
      if (!centre.call("record", ...slip)) centre.call("record", ...slip);
    } else if (kind === "crash") {
      Object.assign(w[0] === "centre" ? centre : office, { when: w[1], k: Number(w[2]) });
    } else if (kind === "round") {
      const copies = late;
      late = [];
      for (const slip of copies) arrive(slip, true);
      for (const [i, slip] of structuredClone(centre.now.waiting()).entries()) {
        const fate = w[0][i % w[0].length];
        for (let n = times[fate] ?? 1; n > 0; n--) arrive(slip, fate !== "r");
        if (fate === "l") late.push(slip);
      }
      out.push(`waiting ${centre.now.waiting().length}`);
    } else {
      out.push(`${w[0]} ${centre.now.total(w[0])} ${office.now.total(w[0])}`);
    }
  }
  console.log(out.join("\n"));
}

main();
