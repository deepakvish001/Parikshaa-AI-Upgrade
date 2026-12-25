const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function pushLeft(path, left, u) {
  while (u) {
    path.push(u);
    u = left[u];
  }
}

// Index 0 is unused; node 1 is the root if the tree has a node. Return all keys in order.
function mergedScores(key1, left1, right1, key2, left2, right2) {
  // TODO: your code here
  return [];
}

function build(key) {
  const left = new Int32Array(key.length);
  const right = new Int32Array(key.length);
  const path = [];
  for (let i = 1; i < key.length; i++) {
    if (path.length) {
      if (key[i] < key[path[path.length - 1]]) {
        left[path[path.length - 1]] = i;
      } else {
        let above = path.pop();
        while (path.length && key[path[path.length - 1]] < key[i]) above = path.pop();
        right[above] = i;
      }
    }
    path.push(i);
  }
  return [left, right];
}

// read the input, solve, print
