**Find the number of different customers, and the largest number of cards held by one customer.**

There are `n` loyalty cards. Each card stores two phone numbers, written as ids. The two ids of a card may be equal.

Two cards that have a phone id in common belong to the **same customer**. This spreads: if card A shares a number with card B, and B shares one with card C, then all three are one customer.

Write the function `countCustomers(n, first, second)` (in Python and C: `count_customers`) that returns these two numbers.
