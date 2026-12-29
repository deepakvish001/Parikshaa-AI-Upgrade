class Day {
  static MON = new Day("MON");
  static TUE = new Day("TUE");
  static WED = new Day("WED");
  static THU = new Day("THU");
  static FRI = new Day("FRI");
  static SAT = new Day("SAT");
  static SUN = new Day("SUN");
  #name;
  constructor(name) {
    this.#name = name; // TODO: give each day its hours
  }

  static all() {
    return [Day.MON, Day.TUE, Day.WED, Day.THU, Day.FRI, Day.SAT, Day.SUN];
  }

  name() {
    return this.#name;
  }

  opens() {
    return 0;
  }

  closes() {
    return 0;
  }

  hoursOpen() {
    return 0;
  }

  isOpenAt(hour) {
    return false;
  }

  next() {
    return this;
  }
}

class Shop {
  holiday(day) {}
  isOpen(day, hour) {
    return false;
  }

  hoursAWeek() {
    return 0;
  }

  waitFrom(day, hour) {
    return 0;
  }
}

// ---- The program around your classes. ----
const dayNamed = (name) => Day.all().find((day) => day.name() === name);
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const shops = new Map();
for (const row of rows.slice(1)) {
  const [command, name, word, hour] = row.trim().split(" ");
  const shop = shops.get(name);
  if (command === "day") {
    const day = dayNamed(name);
    out.push([day.opens(), day.closes(), day.hoursOpen(), day.next().name()].join(" "));
  } else if (command === "new") shops.set(name, new Shop());
  else if (command === "holiday") shop.holiday(dayNamed(word));
  else if (command === "week") out.push(shop.hoursAWeek());
  else if (command === "open") out.push(shop.isOpen(dayNamed(word), Number(hour)) ? "yes" : "no");
  else out.push(shop.waitFrom(dayNamed(word), Number(hour)));
}

console.log(out.join("\n"));
