Make `n` orders in batches with the smallest total number of minutes.

- The orders wait in a fixed line. Order `i` needs `t[i]` minutes on the tawa.
- A **batch** is a group of **orders next to each other**, with **at most `k` orders**.
- A batch takes as long as its **slowest** order.
- Before every batch, `c` minutes go on cleaning and heating.
- Batches are made one after another, and the line order cannot change.

**Return the smallest total minutes.**

Write the function `leastMinutes(t, k, c)` (in Python and C: `least_minutes`) that returns this total.
