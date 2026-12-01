It is the week before Eid, and Master ji, the tailor in Hyderabad's Laad Bazaar, has `n` orders on his table. Order `i` needs `t[i]` hours of stitching. Master ji has one sewing machine, so he stitches **one order at a time**, from hour 0, with no breaks, and he never leaves an order half done.

Every customer is in a hurry. To keep them happy, Master ji has promised each one a discount: customer `i` gets `w[i]` rupees off for **every hour** until their order is ready. If order `i` is finished at hour `C[i]`, that customer's discount is `w[i] × C[i]` rupees.

Master ji may choose the order in which he stitches.

**Print the smallest possible total discount, `w[0] × C[0] + w[1] × C[1] + ... + w[n - 1] × C[n - 1]`.**

For example, with `t = 1 10 100` and `w = 1 100 2`, the best plan stitches the second order (10 hours) first, then the first order, then the third. They finish at hours 10, 11 and 111, and the total discount is `100 × 10 + 1 × 11 + 2 × 111 = 1233`.

Write the function `leastFine(t, w)`, which returns the smallest total. In Python and C the name is `least_fine`. With up to `100000` orders, trying all orders is impossible, and even picking the best next order by scanning all waiting orders is too slow.
