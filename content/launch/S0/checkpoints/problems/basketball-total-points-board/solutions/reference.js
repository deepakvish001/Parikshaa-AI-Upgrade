const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const near = Number(data[0]);    // near baskets (2 points each) are already read
const far = Number(data[1]);    // far baskets (3 points each) are already read
const free_throws = Number(data[2]);    // free throws (1 point each) are already read

const total = 2 * near + 3 * far + free_throws;
console.log(`Points: ${total}`);
