const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function pushLeft(path, left, u) {
  while (u) {
    path.push(u);
    u = left[u];
  }
}

// Index 0 is unused; node 1 is the root if the tree has a node. Return all keys in order.
function mergedScores(key1, left1, right1, key2, left2, right2) {
  const one = [];
  const two = [];
  const out = [];
  pushLeft(one, left1, key1.length > 1 ? 1 : 0);
  pushLeft(two, left2, key2.length > 1 ? 1 : 0);
  while (one.length || two.length) {
    if (one.length && (!two.length || key1[one[one.length - 1]] <= key2[two[two.length - 1]])) {
      const u = one.pop();
      out.push(key1[u]);
      pushLeft(one, left1, right1[u]);
    } else {
      const u = two.pop();
      out.push(key2[u]);
      pushLeft(two, left2, right2[u]);
    }
  }
  return out;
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

const n = data[0];
const m = data[n + 1];
const key1 = [0, ...data.slice(1, n + 1)];
const key2 = [0, ...data.slice(n + 2, n + 2 + m)];
const [left1, right1] = build(key1);
const [left2, right2] = build(key2);
console.log(mergedScores(key1, left1, right1, key2, left2, right2).join(" "));
