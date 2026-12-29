class NorthLine {
  swipe(card, paise) {
    throw new Error("the program writes swipe");
  }
}

class SouthLine {
  transfer(rupees, card) {
    throw new Error("the program writes transfer");
  }
}

class Gateway {
  charge(card, rupees) {
    throw new Error("write charge in your class");
  }
}

class NorthGateway extends Gateway {
  #line;
  constructor(line) {
    super();
    this.#line = line;
  }
  charge(card, rupees) {
    const code = this.#line.swipe(card, rupees * 100);
    if (code === 0) return "paid";
    return code === 91 || code === 96 ? "busy" : "declined";
  }
}

class SouthGateway extends Gateway {
  #line;
  constructor(line) {
    super();
    this.#line = line;
  }
  charge(card, rupees) {
    const word = this.#line.transfer(rupees, card);
    if (word === "done") return "paid";
    return word === "wait" ? "busy" : "declined";
  }
}

class Terminal {
  #gateway;
  #tries;
  #takings = 0;
  constructor(gateway, tries) {
    this.#gateway = gateway;
    this.#tries = tries;
  }
  pay(card, rupees) {
    let answer = "busy";
    for (let i = 0; i < this.#tries && answer === "busy"; i++) answer = this.#gateway.charge(card, rupees);
    if (answer === "paid") this.#takings += rupees;
    return answer;
  }
  use(gateway) {
    this.#gateway = gateway;
  }
  takings() {
    return this.#takings;
  }
}

// ---- The program around your classes. ----
const out = [];

class FakeNorth extends NorthLine {
  answers = [];
  swipe(card, paise) {
    out.push(`north ${card} ${paise}`);
    return this.answers.length ? Number(this.answers.shift()) : 0;
  }
}

class FakeSouth extends SouthLine {
  answers = [];
  transfer(rupees, card) {
    out.push(`south ${rupees} ${card}`);
    return this.answers.length ? this.answers.shift() : "done";
  }
}

class SlipGateway extends Gateway {
  busy = 0;
  charge(card, rupees) {
    out.push(`slip ${card} ${rupees}`);
    if (this.busy > 0) {
      this.busy--;
      return "busy";
    }
    return rupees <= 500 ? "paid" : "declined";
  }
}

const north = new FakeNorth();
const south = new FakeSouth();
const slip = new SlipGateway();
const gateways = { north: new NorthGateway(north), south: new SouthGateway(south), slip };
const terminals = new Map();
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
for (const row of rows.slice(1)) {
  const [kind, ...a] = row.trim().split(" ");
  if (kind === "north") north.answers.push(...a);
  else if (kind === "south") south.answers.push(...a);
  else if (kind === "slip") slip.busy += Number(a[0]);
  else if (kind === "open") terminals.set(a[0], new Terminal(gateways[a[1]], Number(a[2])));
  else if (kind === "use") terminals.get(a[0]).use(gateways[a[1]]);
  else if (kind === "pay") out.push(terminals.get(a[0]).pay(a[1], Number(a[2])));
  else out.push(terminals.get(a[0]).takings());
}
console.log(out.join("\n"));
