class Clock {
  now() {
    throw new Error("write now in your class");
  }
}

class Drive {
  constructor(clock) {} // TODO
  openSpace(user, folder) {
    return false;
  }

  addFolder(user, item, folder) {
    return false;
  }

  addFile(user, item, folder) {
    return false;
  }

  share(user, item, other, right) {
    return false;
  }

  move(user, item, folder) {
    return false;
  }

  remove(user, item) {
    return false;
  }

  can(user, item, right) {
    return false;
  }

  namesIn(user, folder) {
    return [];
  }

  makeLink(user, item, right, minutes) {
    return "";
  }

  cutLink(user, link) {
    return false;
  }

  canByLink(link, item, right) {
    return false;
  }
}

// ---- The program around your classes. ----
class HandClock extends Clock {
  minute = 0;
  now() {
    return this.minute;
  }
}

const METHOD = {
  space: "openSpace", folder: "addFolder", file: "addFile", share: "share", move: "move",
  remove: "remove", can: "can", cut: "cutLink", bylink: "canByLink",
};

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const clock = new HandClock();
const drives = new Map([["main", new Drive(clock)]]);
let d = drives.get("main");
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "drive") {
    if (!drives.has(a[0])) drives.set(a[0], new Drive(clock));
    d = drives.get(a[0]);
  } else if (name === "pass") clock.minute += Number(a[0]);
  else if (name === "names") out.push(d.namesIn(a[0], a[1]).join(" ") || "-");
  else if (name === "link") out.push(d.makeLink(a[0], a[1], a[2], Number(a[3])) || "denied");
  else out.push(d[METHOD[name]](...a) ? "yes" : "no");
}

console.log(out.join("\n"));
