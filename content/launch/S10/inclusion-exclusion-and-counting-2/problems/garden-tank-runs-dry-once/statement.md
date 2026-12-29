Count the orders of pours and draws in which a tank never goes below empty and is empty at least once.

The tank holds `h` buckets in the morning. During the day there are `p` **pours**, each adding one bucket, and `q` **draws**, each taking one bucket out. The order is not known. The tank never overflows.

Two facts hold: no draw was ever made from an empty tank, and the tank was **empty at least once** (the morning and the evening count as moments too).

**For each day, count the orders that agree with both facts,** modulo `1000000007`. All pours look alike, and so do all draws.

Write the function `countOrders(h, p, q)` (in Python and C: `count_orders`) that returns the count for one day.
