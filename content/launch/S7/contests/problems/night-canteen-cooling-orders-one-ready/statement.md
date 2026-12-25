It is exam week, and at minute `0` the night canteen has `n` orders waiting. There is **one stove**, which stays on for `T` minutes, and it cooks one order at a time.

Order `i` needs `t[i]` minutes of stove time and is worth `v[i]` rupees. Hungry students pay less the longer they wait: if the order is **ready at minute `f`**, the canteen gets `v[i] - d[i] * f` rupees for it. This may be negative.

The cook may take any orders, in any order, and drop the rest; a dropped order pays nothing. Every cooked order must be ready by minute `T`.

The canteen also has **one tiffin box packed in advance**. It can serve **at most one order** of your choice from it: that order is ready at minute `0`, uses no stove time and pays its full `v[i]`.

**Find the largest total money the canteen can collect.**

Write the function `mostMoney(v, d, t, T)` (in Python and C: `most_money`) that returns it.
