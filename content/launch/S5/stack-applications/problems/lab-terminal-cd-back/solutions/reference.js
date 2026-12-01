const lines = require("fs").readFileSync(0, "utf8").split("\n");

// Frames of a linked stack: frame k has a name and a parent frame. Frame 0 is the root and is its own
// parent. A directory is just the index of its top frame, so cur and prev are two numbers.
const name = [""];
const parent = [0];
let cur = 0;
let prev = 0;

function changeDir(path) {
  if (path === "-") {
    [cur, prev] = [prev, cur];
    return;
  }
  let node = path[0] === "/" ? 0 : cur;
  for (const part of path.split("/")) {
    if (part === "" || part === ".") continue;
    if (part === "..") node = parent[node];
    else {
      name.push(part);
      parent.push(node);
      node = name.length - 1;
    }
  }
  prev = cur;
  cur = node;
}

function printDir() {
  const parts = [];
  for (let node = cur; node !== 0; node = parent[node]) parts.push(name[node]);
  return "/" + parts.reverse().join("/");
}

const q = Number(lines[0]);
const out = [];
for (let i = 1; i <= q; i++) {
  const line = lines[i].replace(/\r$/, "");
  if (line === "pwd") out.push(printDir());
  else changeDir(line.slice(3));
}
process.stdout.write(out.join("\n") + (out.length ? "\n" : ""));
