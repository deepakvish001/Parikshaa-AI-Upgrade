const lines = require("fs").readFileSync(0, "utf8").split("\n");

// Keep the folders as frames of a linked stack: name[k] and parent[k], frame 0 is the root.
// A directory is the index of its top frame. Do not copy a whole path on every command.
const name = [""];
const parent = [0];
let cur = 0;
let prev = 0;

// Apply "cd path". path is "-", "/", or names, "." and ".." joined by '/', maybe with a leading '/'.
function changeDir(path) {
  // TODO: your code here
}

// Return the current directory as an absolute path, like "/" or "/home/ravi".
function printDir() {
  // TODO: your code here
  return "";
}

// read the input, solve, print
