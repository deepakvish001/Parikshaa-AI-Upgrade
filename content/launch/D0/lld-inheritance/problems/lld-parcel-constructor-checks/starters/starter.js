class Desk {
  nextNumber() {
    throw new Error("write nextNumber in your class");
  }
}

class Parcel {
  constructor(desk, weight) {} // TODO
  number() {
    return 0;
  }

  charge() {
    return 0;
  }
}

class FragileParcel extends Parcel {
  constructor(desk, weight, layers) {
    super(desk, weight);
  }

  charge() {
    return 0;
  }
}

class ColdParcel extends Parcel {
  constructor(desk, weight, hours) {
    super(desk, weight);
  }

  charge() {
    return 0;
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
