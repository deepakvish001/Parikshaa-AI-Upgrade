Farms join one by one along a road; farm `i` is at point `x` (km from the bottom) and sends `w` cans every day. **After each farm joins, find the best point `p` for a chilling centre and the daily cost there.**

- A farm **below** the centre (`x < p`) pays `a` rupees per can per km.
- A farm **above** the centre (`x > p`) pays `b` rupees per can per km.
- The best point has the smallest total cost over all farms so far. If several points have that cost, take the lowest one.
- Every report may choose a new point.

Print the best point after each farm. Then, once, print the **sum of the daily costs** of all these reports (one cost per farm that joined).

Write the function `centreReport(a, b, farms)` (in Python and C: `centre_report`) that gives the best point for each farm and that sum. The sum fits in a signed 64-bit integer, but it can pass 2^53, so in JavaScript keep it as a `BigInt`.
