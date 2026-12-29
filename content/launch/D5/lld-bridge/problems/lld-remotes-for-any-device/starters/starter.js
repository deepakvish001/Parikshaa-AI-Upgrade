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
  isOn() {
    return false; // TODO
  }

  power(on) {}
  level() {
    return 0;
  }

  setLevel(level) {}
  topLevel() {
    return 0;
  }
}

class Fan extends Device {
  isOn() {
    return false;
  }

  power(on) {}
  level() {
    return 0;
  }

  setLevel(level) {}
  topLevel() {
    return 0;
  }
}

class Remote {
  constructor(device) {}
  press() {
    return false;
  }

  up() {
    return 0;
  }

  down() {
    return 0;
  }
}

class SmartRemote extends Remote {
  mute() {
    return 0;
  }

  jump(level) {
    return 0;
  }

  connect(device) {}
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
