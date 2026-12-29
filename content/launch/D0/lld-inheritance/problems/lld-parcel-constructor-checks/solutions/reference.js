class Desk {
  nextNumber() {
    throw new Error("write nextNumber in your class");
  }
}

class Parcel {
  #weight;
  #number;
  constructor(desk, weight) {
    if (weight < 1 || weight > 30) throw new Error("weight");
    this.#weight = weight;
    this.#number = desk.nextNumber();
  }
  number() {
    return this.#number;
  }
  charge() {
    return 40 * this.#weight;
  }
}

class FragileParcel extends Parcel {
  #layers;
  constructor(desk, weight, layers) {
    super(desk, weight);
    if (layers < 2) throw new Error("layers");
    this.#layers = layers;
  }
  charge() {
    return super.charge() + 15 * this.#layers;
  }
}

class ColdParcel extends Parcel {
  #hours;
  constructor(desk, weight, hours) {
    super(desk, weight);
    if (hours < 1 || hours > 48) throw new Error("hours");
    this.#hours = hours;
  }
  charge() {
    return super.charge() + 5 * this.#hours;
  }
}

// ---- The program around your classes. ----
class CountingDesk extends Desk {
  given = 0;
  nextNumber() {
    this.given += 1;
    return this.given;
  }
}

class GiftParcel extends FragileParcel {
  constructor(desk, weight, layers, ribbon) {
    super(desk, weight, layers);
    if (ribbon < 1 || ribbon > 9) throw new Error("ribbon");
  }
  charge() {
    return super.charge() + 10;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const kinds = { plain: Parcel, fragile: FragileParcel, cold: ColdParcel, gift: GiftParcel };
const desk = new CountingDesk();
const out = [];
for (const row of rows.slice(1)) {
  const [word, ...rest] = row.trim().split(" ");
  if (word === "given") {
    out.push(desk.given);
    continue;
  }
  try {
    const parcel = new kinds[word](desk, ...rest.map(Number));
    out.push(`${parcel.number()} ${parcel.charge()}`);
  } catch (error) {
    out.push(`refused ${error.message}`);
  }
}
console.log(out.join("\n"));
