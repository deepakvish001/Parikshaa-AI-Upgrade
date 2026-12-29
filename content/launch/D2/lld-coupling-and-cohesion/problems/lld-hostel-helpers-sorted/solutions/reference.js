class RoomPlan {
  #perFloor;
  constructor(perFloor) {
    this.#perFloor = perFloor;
  }
  #floor(room) {
    return Math.floor((room - 1) / this.#perFloor);
  }
  label(room) {
    return `${this.#floor(room)}-${((room - 1) % this.#perFloor) + 1}`;
  }
  sameFloor(a, b) {
    return this.#floor(a) === this.#floor(b);
  }
}

class MessPlan {
  #rate;
  #rebate;
  #least;
  constructor(rate, rebate, least) {
    this.#rate = rate;
    this.#rebate = rebate;
    this.#least = least;
  }
  bill(days, absent) {
    const less = absent >= this.#least ? absent * this.#rebate : 0;
    return days * this.#rate - less;
  }
}

class LateFine {
  #perDay;
  #cap;
  constructor(perDay, cap) {
    this.#perDay = perDay;
    this.#cap = cap;
  }
  fine(days) {
    return Math.min(this.#cap, days * this.#perDay);
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const hostels = new Map();
for (const row of rows.slice(1)) {
  const [kind, name, ...rest] = row.trim().split(" ");
  const a = rest.map(Number);
  if (kind === "hostel") {
    hostels.set(name, { rooms: new RoomPlan(a[0]), mess: new MessPlan(a[1], a[2], a[3]), late: new LateFine(a[4], a[5]) });
    continue;
  }
  const h = hostels.get(name);
  if (kind === "room") out.push(h.rooms.label(a[0]));
  else if (kind === "floor") out.push(h.rooms.sameFloor(a[0], a[1]) ? "yes" : "no");
  else if (kind === "mess") out.push(h.mess.bill(a[0], a[1]));
  else out.push(h.late.fine(a[0]));
}
console.log(out.join("\n"));
