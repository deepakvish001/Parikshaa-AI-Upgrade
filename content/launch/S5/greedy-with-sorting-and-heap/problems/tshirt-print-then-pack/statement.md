Choose the order of jobs through a printer and then a packing table so that everything finishes earliest.

There are `n` orders. Order `i` first needs `a[i]` minutes at the **printer**, and only then `b[i]` minutes at the **packing table**. Each station does **one order at a time** without stopping midway, and **both use the same order**. Work starts at minute 0; either side may wait for the other.

There are `t` fests. **For each, print the earliest minute at which every order is packed.**

Write `fastestFinish(printTime, packTime)` (in Python and C: `fastest_finish`). A fest has up to `10^5` orders, so trying every order of them is too slow.
