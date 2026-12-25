A garden tank holds `h` buckets of water in the morning. During the day there are `p` **pours**, each adding one bucket, and `q` **draws**, each taking one bucket out. The gardener knows these numbers but not the order. The tank is very large and never overflows.

The evening notes say two things: no draw was ever made from an empty tank, and the tank was **empty at least once** (the morning and the evening count as moments too).

**For each day, count the orders of pours and draws that agree with both notes,** modulo `1000000007`. All pours look alike, and so do all draws.

Write the function `countOrders(h, p, q)` (in Python and C: `count_orders`) that returns the count for one day.
