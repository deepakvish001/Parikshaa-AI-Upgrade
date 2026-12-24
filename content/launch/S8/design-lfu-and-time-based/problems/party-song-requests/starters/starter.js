const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class SongQueue {
  request(song) { return 0; }
  playNext() { return -1; }
}

// read the input, solve, print
