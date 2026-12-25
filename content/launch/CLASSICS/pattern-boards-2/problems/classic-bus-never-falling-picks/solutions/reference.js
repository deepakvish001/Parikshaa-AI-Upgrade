const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the different never-falling sequences of length 2 or more.
function listRising(n, a) {
  const found = [];
  const path = [];
  const grow = (start) => {
    if (path.length >= 2) found.push(path.slice());
    const used = new Set();
    for (let i = start; i < n; i++) {
      if (used.has(a[i]) || (path.length && a[i] < path[path.length - 1])) continue;
      used.add(a[i]);
      path.push(a[i]);
      grow(i + 1);
      path.pop();
    }
  };
  grow(0);
  return found;
}

const found = listRising(data[0], data.slice(1));
console.log(found.length ? found.map((row) => row.join(" ")).join("\n") : "none");
