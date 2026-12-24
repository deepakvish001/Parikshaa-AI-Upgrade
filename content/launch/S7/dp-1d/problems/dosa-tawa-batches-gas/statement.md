At a dosa counter, `n` orders wait in a fixed line. Order `i` needs `t[i]` minutes on the tawa.

The cook makes them in **batches**. A batch is a group of **orders that stand next to each other** in the line, with **at most `k` orders**. All orders of a batch go on the tawa together, so the batch takes as long as its **slowest** order. Before every batch he also spends `c` minutes cleaning and heating the tawa. Batches are made one after another and the line order cannot change.

**Find the smallest total number of minutes to make all orders.**

Write the function `leastMinutes(t, k, c)` (in Python and C: `least_minutes`) that returns this total.
