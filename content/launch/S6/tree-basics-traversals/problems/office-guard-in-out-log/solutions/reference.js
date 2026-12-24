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

// Return the register: +room when the guard goes in, -room when he comes out.
function guardLog(root) {
  const out = [];
  const walk = (node) => {
    if (node === null) return;
    out.push(node.val);
    walk(node.left);
    walk(node.right);
    out.push(-node.val);
  };
  walk(root);
  return out;
}

const m = data[0];
const root = build(data.slice(1, m + 1));
console.log(guardLog(root).join(" "));
