const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a is the level order, -1 for no child
function build(a) {
  const make = (val) => ({ val, left: null, right: null });
  const root = make(a[0]);
  const q = [root];
  let i = 1;
  for (let h = 0; h < q.length; h++) {
    const node = q[h];
    if (i < a.length && a[i] !== -1) q.push((node.left = make(a[i])));
    i++;
    if (i < a.length && a[i] !== -1) q.push((node.right = make(a[i])));
    i++;
  }
  return root;
}

// Return the position of station x in the three lists, counting from 1.
function placeInRounds(root, x) {
  const lists = [[], [], []];
  const walk = (node) => {
    if (node === null) return;
    lists[0].push(node.val);
    walk(node.left);
    lists[1].push(node.val);
    walk(node.right);
    lists[2].push(node.val);
  };
  walk(root);
  return lists.map((row) => row.indexOf(x) + 1);
}

const m = data[0];
const root = build(data.slice(1, m + 1));
const x = data[m + 1];
console.log(placeInRounds(root, x).join(" "));
