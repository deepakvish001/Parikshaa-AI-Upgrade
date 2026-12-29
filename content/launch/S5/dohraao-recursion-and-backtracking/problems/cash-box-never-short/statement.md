Count the different orders of cash entries in which the cash box never goes below 0.

The box starts with `c` rupees. There are `n` entries: positive is cash in, negative is cash out. An order is **possible** if after every entry, `c` plus the entries so far is at least 0.

Two orders are the **same** if they give the same list of amounts: with `5, 5, -3`, swapping the two 5s still gives `5 5 -3`.

**Print how many different lists of amounts are possible.** If at least one is, print on the next line the **first** in dictionary order, comparing as numbers, so `-3` comes before `5`. If none, print only `0`.

Write `countOrders(a, c)` (in Python and C: `count_orders`) that returns the count and keeps the first list.

There are at most 16 entries, and they can be written in at most `2 · 10^5` different lists, before the box rule.
