class HostelUtils {
  static ROOMS_PER_FLOOR = 10;
  static MESS_RATE = 90;
  static MESS_REBATE = 40;
  static LEAST_ABSENT = 5;
  static FINE_PER_DAY = 2;
  static FINE_CAP = 100;
  static floorOf(room) {
    return Math.floor((room - 1) / HostelUtils.ROOMS_PER_FLOOR);
  }

  static roomLabel(room) {
    return `${HostelUtils.floorOf(room)}-${((room - 1) % HostelUtils.ROOMS_PER_FLOOR) + 1}`;
  }

  static sameFloor(a, b) {
    return HostelUtils.floorOf(a) === HostelUtils.floorOf(b);
  }

  static messBill(days, absent) {
    const less = absent >= HostelUtils.LEAST_ABSENT ? absent * HostelUtils.MESS_REBATE : 0;
    return days * HostelUtils.MESS_RATE - less;
  }

  static lateFine(days) {
    return Math.min(HostelUtils.FINE_CAP, days * HostelUtils.FINE_PER_DAY);
  }
}

// TODO: move each function to the class it belongs to, with that hostel's own numbers
class RoomPlan {
  constructor(perFloor) {}
  label(room) {
    return HostelUtils.roomLabel(room);
  }

  sameFloor(a, b) {
    return HostelUtils.sameFloor(a, b);
  }
}

class MessPlan {
  constructor(rate, rebate, least) {}
  bill(days, absent) {
    return HostelUtils.messBill(days, absent);
  }
}

class LateFine {
  constructor(perDay, cap) {}
  fine(days) {
    return HostelUtils.lateFine(days);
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
