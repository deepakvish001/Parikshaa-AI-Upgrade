const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the total refund for a purchase on each day.
function refunds(k, price) {
  const n = price.length;
  const last = price.slice();
  const result = new Array(n).fill(0);
  const st = [];
  for (let i = n - 1; i >= 0; i--) {
    while (st.length && price[st[st.length - 1]] >= price[i]) st.pop();
    if (st.length && st[st.length - 1] - i <= k) last[i] = last[st[st.length - 1]];
    result[i] = price[i] - last[i];
    st.push(i);
  }
  return result;
}

console.log(refunds(data[1], data.slice(2)).join(" "));
