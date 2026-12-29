class Device {
  isOn() {
    throw new Error("write isOn in your class");
  }
  power(on) {
    throw new Error("write power in your class");
  }
  level() {
    throw new Error("write level in your class");
  }
  setLevel(level) {
    throw new Error("write setLevel in your class");
  }
  topLevel() {
    throw new Error("write topLevel in your class");
  }
}

class Tv extends Device {
  #on = false;
  #level = 10;
  isOn() {
    return this.#on;
  }
  power(on) {
    this.#on = on;
  }
  level() {
    return this.#level;
  }
  setLevel(level) {
    this.#level = Math.max(0, Math.min(40, level));
  }
  topLevel() {
    return 40;
  }
}

class Fan extends Device {
  #on = false;
  #level = 1;
  isOn() {
    return this.#on;
  }
  power(on) {
    this.#on = on;
    if (!on) this.#level = 1;
  }
  level() {
    return this.#level;
  }
  setLevel(level) {
    this.#level = Math.max(1, Math.min(5, level));
  }
  topLevel() {
    return 5;
  }
}

class Remote {
  constructor(device) {
    this.device = device;
  }
  press() {
    this.device.power(!this.device.isOn());
    return this.device.isOn();
  }
  up() {
    const d = this.device;
    if (d.isOn() && d.level() < d.topLevel()) d.setLevel(d.level() + 1);
    return d.level();
  }
  down() {
    const d = this.device;
    if (d.isOn() && d.level() > 0) d.setLevel(d.level() - 1);
    return d.level();
  }
}

class SmartRemote extends Remote {
  #kept = null;
  #giveBack() {
    if (this.#kept === null) return;
    this.device.setLevel(this.#kept);
    this.#kept = null;
  }
  press() {
    this.#kept = null;
    return super.press();
  }
  up() {
    if (this.device.isOn()) this.#giveBack();
    return super.up();
  }
  down() {
    if (this.device.isOn()) this.#giveBack();
    return super.down();
  }
  mute() {
    if (this.device.isOn()) {
      if (this.#kept === null) {
        this.#kept = this.device.level();
        this.device.setLevel(0);
      } else {
        this.#giveBack();
      }
    }
    return this.device.level();
  }
  jump(level) {
    this.#kept = null;
    if (!this.device.isOn()) this.device.power(true);
    this.device.setLevel(Math.min(level, this.device.topLevel()));
    return this.device.level();
  }
  connect(device) {
    this.#giveBack();
    this.device = device;
  }
}

// ---- The program around your classes. ----
class Heater extends Device {
  on = false;
  now = 4;
  isOn() {
    return this.on;
  }
  power(on) {
    this.on = on;
    out.push(`heater power ${on ? "on" : "off"}`);
  }
  level() {
    return this.now;
  }
  setLevel(level) {
    this.now = level;
    out.push(`heater level ${level}`);
  }
  topLevel() {
    return 9;
  }
}

const lines = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const kinds = { tv: Tv, fan: Fan, heater: Heater };
const devices = new Map();
const remotes = new Map();
for (const line of lines.slice(1)) {
  const [name, key, a] = line.trim().split(" ");
  if (name in kinds) devices.set(key, new kinds[name]());
  else if (name === "basic") remotes.set(key, new Remote(devices.get(a)));
  else if (name === "smart") remotes.set(key, new SmartRemote(devices.get(a)));
  else if (name === "connect") remotes.get(key).connect(devices.get(a));
  else if (name === "show") {
    const d = devices.get(key);
    out.push(`${d.isOn() ? "on" : "off"} ${d.level()}`);
  } else {
    const r = remotes.get(key);
    let answer;
    if (name === "press") answer = r.press() ? "on" : "off";
    else if (name === "up") answer = r.up();
    else if (name === "down") answer = r.down();
    else if (name === "mute") answer = r.mute();
    else answer = r.jump(Number(a));
    out.push(answer);
  }
}
console.log(out.join("\n"));
