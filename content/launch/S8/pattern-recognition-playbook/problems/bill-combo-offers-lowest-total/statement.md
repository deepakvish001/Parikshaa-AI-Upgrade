**Find the lowest total the whole bill can have.** There are `n` items with prices `price[i]`. Split them into **groups of neighbours**, without changing the order. Every item is in exactly one group, and a group has 1, 2 or 3 items:

- **1 item**: you pay its price.
- **2 items**: you pay their sum minus `d`, but never less than `0`.
- **3 items**: the cheapest of the three is free.

Write the function `lowestBill(price, d)` (in Python and C: `lowest_bill`) that returns this total.
