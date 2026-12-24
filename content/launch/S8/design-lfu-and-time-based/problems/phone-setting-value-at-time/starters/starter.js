const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class SettingsLog {
  change(setting, time, value) { return -1; }
  valueAt(setting, time) { return -1; }
}

// read the input, solve, print
