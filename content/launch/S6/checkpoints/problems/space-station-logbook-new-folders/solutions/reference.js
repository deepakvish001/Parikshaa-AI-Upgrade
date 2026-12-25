const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// paths is an array of strings. Return one count for each path.
function newFolders(paths) {
  const made = new Set();
  return paths.map((path) => {
    let count = 0;
    for (let i = 0; i <= path.length; i++) {
      if (i === path.length || path[i] === "/") {
        const folder = path.slice(0, i);
        if (!made.has(folder)) {
          made.add(folder);
          count++;
        }
      }
    }
    return count;
  });
}

console.log(newFolders(data.slice(1)).join(" "));
