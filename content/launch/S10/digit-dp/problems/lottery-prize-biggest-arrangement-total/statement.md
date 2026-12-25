A lottery prints tickets `0, 1, 2, ..., N`. Every ticket shows exactly `W` digits, where `W` is the number of digits of `N`. Smaller numbers get zeros in front.

The prize of a ticket is **the largest number you can make by rearranging its `W` digits**. For example, with `W = 3` the ticket `040` has prize `400`.

**Find the sum of the prizes of all tickets, modulo `1000000007`.**

Write the function `prizeFund(n)` (in Python and C: `prize_fund`), where `n` is `N` written as a string.
