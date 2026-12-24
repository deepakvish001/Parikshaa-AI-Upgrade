const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class Equalizer {
  constructor(n) {}
  moveSlider(slider, level) { return 0; }
  savePreset() { return 0; }
  levelIn(preset, slider) { return 0; }
}

// read the input, solve, print
