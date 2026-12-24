const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class OpenApps {
  constructor(limit) {}
  openApp(app) { return -1; }
  closeApp(app) { return 0; }
  previousApp() { return -1; }
}

// read the input, solve, print
