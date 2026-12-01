Pooja keeps the accounts of the college canteen in Nagpur. The canteen has one cash box. In the morning it holds `c` rupees.

Yesterday the canteen had `n` cash entries. A **positive** entry is cash that came in (a sale). A **negative** entry is cash that went out (paying the milkman, giving change to the bread supplier). Pooja has the list of amounts, but she lost the order in which they happened.

The box can never pay out money it does not have. So an order of the entries is **possible** only if the cash in the box never goes **below 0**: after every entry, `c` plus the entries so far is at least 0. Exactly 0 is allowed.

Pooja only sees amounts. Two orders are the **same** if they give the same list of amounts. With the entries `5, 5, -3`, putting the first 5 first or the second 5 first gives the same list `5 5 -3`.

**Print how many different lists of amounts are possible.** If at least one is possible, print on the next line the **first** possible list in dictionary order: compare two lists by their first amount where they differ, as numbers, so `-3` comes before `5`.

If no order is possible, print only `0`.

Write a function `countOrders(a, c)` (in Python and C: `count_orders`) that returns the count and keeps the first possible list.

There are at most 16 entries, and the amounts repeat a lot: the statement promises that the entries can be written in at most `2 · 10^5` different lists of amounts at all, before the rule about the box is checked.
