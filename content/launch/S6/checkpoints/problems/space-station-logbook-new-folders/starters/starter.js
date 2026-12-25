const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// paths is an array of strings. Return one count for each path.
function newFolders(paths) {
  // TODO: your code here
  return paths.map(() => 0);
}

// read the input, solve, print
