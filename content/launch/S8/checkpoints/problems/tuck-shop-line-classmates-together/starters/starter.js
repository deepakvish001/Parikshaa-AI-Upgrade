const data = require("fs").readFileSync(0, "utf8").split("\n");

// join(s, c), serve() -> student or -1, leave(s).
class TuckLine {
  join(s, c) {}
  serve() { return -1; }
  leave(s) {}
}

// read the input, run the operations on a TuckLine, print
