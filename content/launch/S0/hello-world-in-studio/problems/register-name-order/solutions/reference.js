const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const first = data[0];
const surname = data[1];
console.log(surname + ", " + first);
console.log(first + " " + surname);
