Choose which orders to cook on one stove, and in what order, to collect the most money.

- There are `n` orders at minute `0`. **One stove** runs for `T` minutes and cooks one order at a time.
- Order `i` needs `t[i]` minutes and is worth `v[i]` rupees.
- If it is **ready at minute `f`**, the canteen gets `v[i] - d[i] * f`. This may be negative.
- You may take any orders in any order and drop the rest. A dropped order pays nothing.
- Every cooked order must be ready by minute `T`.
- **One pre-packed tiffin** can serve **at most one order**: it is ready at minute `0`, uses no stove time and pays its full `v[i]`.

**Return the largest total money.**

Write the function `mostMoney(v, d, t, T)` (in Python and C: `most_money`) that returns it.
