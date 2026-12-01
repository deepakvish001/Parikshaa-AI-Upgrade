const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const name = data[0];
// the first backslash is written once: "\P" is just P, so the output starts D:Projects
console.log("D:\Projects\\" + name + "\\code");
