const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class OfflineShelf {
  constructor(slots) {}
  download(video, minute) { return -1; }
  resume(video) { return -1; }
}

// read the input, solve, print
