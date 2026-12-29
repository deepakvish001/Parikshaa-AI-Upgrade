// JavaScript has no interfaces. A device plays a role when it has the methods:
//   Readable:   read()
//   Switchable: turnOn(), turnOff(), isOn()
//   Dimmable:   setLevel(level)

class Thermometer {
  #degrees;
  constructor(degrees) {
    this.#degrees = degrees;
  }
  read() {
    return this.#degrees;
  }
}

class Plug {
  #on = false;
  turnOn() {
    this.#on = true;
  }
  turnOff() {
    this.#on = false;
  }
  isOn() {
    return this.#on;
  }
}

class DimLight extends Plug {
  #level = 100;
  read() {
    return this.isOn() ? this.#level : 0;
  }
  setLevel(level) {
    if (level === 0) return this.turnOff();
    this.#level = level;
    this.turnOn();
  }
}

class SwitchPanel {
  #devices = [];
  attach(device) {
    return this.#devices.push(device);
  }
  press(button) {
    const device = this.#devices[button - 1];
    if (!device) return "no-button";
    if (device.isOn()) {
      device.turnOff();
      return "off";
    }
    device.turnOn();
    return "on";
  }
  allOff() {
    const lit = new Set(this.#devices.filter((device) => device.isOn()));
    for (const device of lit) device.turnOff();
    return lit.size;
  }
}

// ---- The program around your classes. ----
class Fan {
  spins = false;
  ons = 0;
  offs = 0;
  turnOn() {
    this.spins = true;
    this.ons++;
  }
  turnOff() {
    this.spins = false;
    this.offs++;
  }
  isOn() {
    return this.spins;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const makers = { thermo: Thermometer, plug: Plug, light: DimLight, fan: Fan };
const roles = { read: ["read"], switch: ["turnOn", "turnOff", "isOn"], dim: ["setLevel"] };
const plays = (d, role) => roles[role].some((m) => typeof d[m] === "function");
const panel = new SwitchPanel();
const home = new Map();
function use(what, d, level) {
  if (!plays(d, what === "read" || what === "dim" ? what : "switch")) return "cannot";
  if (what === "read") return d.read();
  if (what === "attach") return panel.attach(d);
  if (what === "state") return d.isOn() ? "on" : "off";
  if (what === "dim") d.setLevel(level);
  else if (what === "on") d.turnOn();
  else d.turnOff();
  return "ok";
}
for (const row of rows.slice(1)) {
  const [what, name, number] = row.trim().split(" ");
  const d = home.get(name);
  if (makers[what]) home.set(name, new makers[what](Number(number)));
  else if (what === "press") out.push(panel.press(Number(name)));
  else if (what === "alloff") out.push(panel.allOff());
  else if (what === "roles") out.push(Object.keys(roles).filter((r) => plays(d, r)).join(" ") || "-");
  else if (what === "calls") out.push(`${d.ons} ${d.offs}`);
  else out.push(use(what, d, Number(number)));
}
console.log(out.join("\n"));
