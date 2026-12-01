const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the size of the sand timer is already read

// yahan likho: top half, i from 1 to n: i - 1 spaces and 2(n - i) + 1 stars; bottom half, i from 2 to n: n - i spaces and 2i - 1 stars
