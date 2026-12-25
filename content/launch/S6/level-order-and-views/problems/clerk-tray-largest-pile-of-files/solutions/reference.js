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

// Return the largest number of files on the tray and the file put on top when that first happened.
function trayPeak(root) {
  const tray = [];
  let node = root;
  let best = 0;
  let name = 0;
  while (node || tray.length) {
    while (node) {
      tray.push(node);
      if (tray.length > best) {
        best = tray.length;
        name = node.val;
      }
      node = node.left;
    }
    node = tray.pop().right;
  }
  return [best, name];
}

const m = data[0];
const root = build(data.slice(1, m + 1));
console.log(trayPeak(root).join(" "));
