const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number of stops is already read

for (let i = 1; i <= n; i++) {
    const a = Number(data[2 * i - 1]);   // people who get off at stop i (already read)
    const b = Number(data[2 * i]);       // people who get on at stop i (already read)
    // yahan likho: update the number on board in the right order and keep the largest
}

// yahan likho: print the largest number of people on the bus at any moment
