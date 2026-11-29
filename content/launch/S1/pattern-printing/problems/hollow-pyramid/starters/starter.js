const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the height of the outline is already read

// yahan likho: for each row i (1 to n), print n - i spaces, then 2i - 1 places: a star at the first and the last place (every place in row n), a space in between
