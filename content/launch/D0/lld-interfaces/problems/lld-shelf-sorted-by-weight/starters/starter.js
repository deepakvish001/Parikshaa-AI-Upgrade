class Weighed {
  name() {
    throw new Error("write name in your class");
  }

  grams() {
    throw new Error("write grams in your class");
  }
}

class Parcel extends Weighed {
  constructor(name, grams) {
    super(); // TODO
  }

  name() {
    return "";
  }

  grams() {
    return 0;
  }
}

class Sack extends Weighed {
  constructor(name, kilos) {
    super();
  }

  name() {
    return "";
  }

  grams() {
    return 0;
  }
}

class Crate extends Weighed {
  constructor(name, bottles, each) {
    super();
  }

  name() {
    return "";
  }

  grams() {
    return 0;
  }
}

class Shelf {
  add(item) {}
  names() {
    return [];
  }

  heaviest() {
    return "";
  }
}

// ---- The program around your classes. ----
class Bucket extends Weighed {
  constructor(name) {
    super();
    this.label = name;
    this.water = 0;
  }

  name() {
    return this.label;
  }

  grams() {
    return 500 + this.water;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const buckets = new Map();
let shelf = new Shelf();
for (const row of rows.slice(1)) {
  const [word, name, ...rest] = row.trim().split(" ");
  const [a, b] = rest.map(Number);
  if (word === "new") shelf = new Shelf();
  else if (word === "parcel") shelf.add(new Parcel(name, a));
  else if (word === "sack") shelf.add(new Sack(name, a));
  else if (word === "crate") shelf.add(new Crate(name, a, b));
  else if (word === "bucket") {
    buckets.set(name, new Bucket(name));
    shelf.add(buckets.get(name));
  } else if (word === "pour") buckets.get(name).water += a;
  else if (word === "names") out.push(shelf.names().join(" ") || "-");
  else out.push(shelf.heaviest() || "-");
}

console.log(out.join("\n"));
