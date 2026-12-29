class Day {
  static MON = new Day("MON", 9, 20);
  static TUE = new Day("TUE", 9, 20);
  static WED = new Day("WED", 9, 14);
  static THU = new Day("THU", 9, 20);
  static FRI = new Day("FRI", 9, 21);
  static SAT = new Day("SAT", 10, 22);
  static SUN = new Day("SUN", 0, 0);
  #name;
  #opens;
  #closes;
  constructor(name, opens, closes) {
    this.#name = name;
    this.#opens = opens;
    this.#closes = closes;
  }
  static all() {
    return [Day.MON, Day.TUE, Day.WED, Day.THU, Day.FRI, Day.SAT, Day.SUN];
  }
  name() {
    return this.#name;
  }
  opens() {
    return this.#opens;
  }
  closes() {
    return this.#closes;
  }
  hoursOpen() {
    return this.#closes - this.#opens;
  }
  isOpenAt(hour) {
    return this.#opens <= hour && hour < this.#closes;
  }
  next() {
    const days = Day.all();
    return days[(days.indexOf(this) + 1) % days.length];
  }
}

class Shop {
  #holidays = new Set();
  holiday(day) {
    this.#holidays.add(day);
  }
  isOpen(day, hour) {
    return !this.#holidays.has(day) && day.isOpenAt(hour);
  }
  hoursAWeek() {
    const working = Day.all().filter((day) => !this.#holidays.has(day));
    return working.reduce((sum, day) => sum + day.hoursOpen(), 0);
  }
  waitFrom(day, hour) {
    for (let wait = 0; wait < 8 * 24; wait++) {
      if (this.isOpen(day, hour)) return wait;
      hour++;
      if (hour === 24) {
        day = day.next();
        hour = 0;
      }
    }
    return -1;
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
