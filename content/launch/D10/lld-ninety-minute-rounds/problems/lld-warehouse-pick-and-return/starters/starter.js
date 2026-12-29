class Walk {
  rank(rack, pieces) {
    throw new Error("write rank in your class");
  }
}

class Warehouse {
  constructor(walk) {} // TODO
  addRack(rack, room) {
    return false;
  }

  putAway(item, quantity) {
    return [];
  }

  available(item) {
    return 0;
  }

  reserve(order, item, quantity) {
    return false;
  }

  pick(order) {
    return [];
  }

  cancel(order) {
    return false;
  }

  takeBack(order, item, quantity, good) {
    return "";
  }

  damaged(item) {
    return 0;
  }

  show(rack) {
    return [];
  }
}

// ---- The program around your classes. ----
class Nearest extends Walk {
  constructor(steps) {
    super();
    this.steps = steps;
  }

  rank(rack, pieces) {
    return this.steps.get(rack);
  }
}

class Fullest extends Walk {
  rank(rack, pieces) {
    return -pieces;
  }
}

class Emptiest extends Walk {
  rank(rack, pieces) {
    return pieces;
  }
}

const walks = { nearest: Nearest, fullest: Fullest, emptiest: Emptiest };
const lines = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let house = null;
let steps = null;
for (const row of lines.slice(1)) {
  const [name, a, b, c, d] = row.trim().split(" ");
  let r;
  if (name === "house") {
    steps = new Map();
    house = new Warehouse(new walks[a](steps));
    continue;
  }

  if (name === "rack") {
    r = house.addRack(a, Number(b));
    if (r) steps.set(a, Number(c));
  } else if (name === "put") r = house.putAway(a, Number(b));
  else if (name === "available") r = house.available(a);
  else if (name === "damaged") r = house.damaged(a);
  else if (name === "show") r = house.show(a);
  else if (name === "reserve") r = house.reserve(a, b, Number(c));
  else if (name === "pick") r = house.pick(a);
  else if (name === "cancel") r = house.cancel(a);
  else r = house.takeBack(a, b, Number(c), d === "good");
  if (Array.isArray(r)) {
    out.push(r.join(" ") || "-");
    r.length = 0;
  } else out.push(typeof r === "boolean" ? (r ? "yes" : "no") : r);
}

console.log(out.join("\n"));
