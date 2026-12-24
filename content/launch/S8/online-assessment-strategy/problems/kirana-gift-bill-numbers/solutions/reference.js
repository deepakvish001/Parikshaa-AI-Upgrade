const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the bill number for each mark, or -1.
function giftBills(bill, mark) {
  const total = [0];
  for (const amount of bill) total.push(total[total.length - 1] + amount);
  return mark.map((t) => {
    let low = 1, high = total.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (total[mid] >= t) high = mid;
      else low = mid + 1;
    }
    return low < total.length ? low : -1;
  });
}

const n = data[0];
console.log(giftBills(data.slice(2, 2 + n), data.slice(2 + n)).join(" "));
