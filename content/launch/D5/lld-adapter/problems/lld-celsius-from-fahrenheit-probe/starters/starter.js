class Thermometer {
  read() {
    throw new Error("write read in your class");
  }
}

// The old device. It counts how often it is asked.
class FahrenheitProbe {
  constructor(shown) {
    this.shown = shown;
    this.asked = 0;
  }

  readFahrenheit() {
    this.asked++;
    return this.shown;
  }
}

class ProbeAdapter extends Thermometer {
  constructor(probe) {
    super(); // TODO
  }

  read() {
    return 0;
  }
}

class HeatAlarm {
  constructor(thermometer, limit) {}
  tooHot() {
    return false;
  }
}

// ---- The program around your classes. ----
class CelsiusMeter extends Thermometer {
  constructor(shown) {
    super();
    this.shown = shown;
    this.asked = 0;
  }

  read() {
    this.asked++;
    return this.shown;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let device, thermometer, alarm;
for (const row of rows.slice(1)) {
  const [name, value] = row.trim().split(" ");
  if (name === "probe") {
    device = new FahrenheitProbe(Number(value));
    thermometer = new ProbeAdapter(device);
  } else if (name === "meter") device = thermometer = new CelsiusMeter(Number(value));
  else if (name === "show") device.shown = Number(value);
  else if (name === "watch") alarm = new HeatAlarm(thermometer, Number(value));
  else if (name === "read") out.push(thermometer.read());
  else if (name === "check") out.push(alarm.tooHot() ? "yes" : "no");
  else out.push(device.asked);
}

console.log(out.join("\n"));
