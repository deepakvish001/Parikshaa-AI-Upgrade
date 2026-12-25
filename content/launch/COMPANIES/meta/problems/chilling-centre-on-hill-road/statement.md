A dairy plans one chilling centre on a hill road. A point on the road is its distance in km from the bottom. Farms join the scheme one by one. Farm `i` is at point `x` and sends `w` cans every day.

The centre can be at any point `p`. Each day every can goes from its farm to the centre:

- a farm **below** the centre (`x < p`) climbs, and pays `a` rupees per can per km;
- a farm **above** the centre (`x > p`) comes down, and pays `b` rupees per can per km.

**After each farm joins, print the best point for all farms so far and the daily cost there.** The best point has the smallest total cost. If several points have that cost, take the lowest one. The centre is only planned, so every report may choose a new point.

Write the function `centreReport(a, b, farms)` (in Python and C: `centre_report`) that returns one pair `(p, cost)` for each farm.
