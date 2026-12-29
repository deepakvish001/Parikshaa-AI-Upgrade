A tailor has `n` orders. Order `i` needs `t[i]` hours. He stitches **one order at a time**, from hour 0, with no breaks and never leaves one half done. He may choose the order.

Customer `i` gets `w[i]` rupees off for **every hour** until their order is ready. So if order `i` finishes at hour `C[i]`, the discount is `w[i] × C[i]`.

**Print the smallest possible total discount, `w[0] × C[0] + w[1] × C[1] + ... + w[n - 1] × C[n - 1]`.**

For example, with `t = 1 10 100` and `w = 1 100 2`, the best plan stitches the second order (10 hours), then the first, then the third. They finish at hours 10, 11 and 111, so the total is `100 × 10 + 1 × 11 + 2 × 111 = 1233`.

Write the function `leastFine(t, w)` (in Python and C: `least_fine`), which returns the smallest total. With up to `100000` orders, trying all orders is impossible, and even picking the best next order by scanning all waiting orders is too slow.
