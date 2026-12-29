const Status = Object.freeze({
  BOOKED: "BOOKED",
  PICKED: "PICKED",
  HUB: "HUB",
  OUT: "OUT",
  DELIVERED: "DELIVERED",
  RETURNED: "RETURNED",
  CANCELLED: "CANCELLED",
});

class Parcel {
  status() {
    return Status.BOOKED; // TODO
  }

  moveTo(status) {
    return false;
  }

  moves() {
    return 0;
  }

  nextStatuses() {
    return [];
  }

  isClosed() {
    return false;
  }
}

// ---- The program around your class. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const parcels = new Map();
for (const row of rows.slice(1)) {
  const [command, name, word] = row.trim().split(" ");
  const parcel = parcels.get(name);
  if (command === "new") parcels.set(name, new Parcel());
  else if (command === "move") out.push(parcel.moveTo(Status[word]) ? "yes" : "no");
  else if (command === "status") out.push(parcel.status() + " " + parcel.moves());
  else if (command === "closed") out.push(parcel.isClosed() ? "yes" : "no");
  else {
    const got = parcel.nextStatuses();
    out.push(got.join(" ") || "-");
    got.length = 0;
  }
}

console.log(out.join("\n"));
