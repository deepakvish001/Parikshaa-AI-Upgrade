A court has `n` pending orders. Order `i` first needs `a[i]` minutes of typing by the clerk, then `b[i]` minutes of signing by the judge. It is worth `v[i]` points.

Both start at minute `0`. Each works on one order at a time and finishes it once started. The judge can start an order only after the clerk has typed it. They can work at the same time on different orders, and you choose the order of work. The court closes at minute `T`.

**Choose some orders so that all of them are signed by minute `T`, with the largest total points.** Print that total.

Write the function `bestValue(T, a, b, v)` (in Python and C: `best_value`).
