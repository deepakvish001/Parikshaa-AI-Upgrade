**Find the smallest amount of money that must be in a shared cash box at the start so that every order can be done.**

- There are `k` food counters and **one cash box** for all of them.
- Each counter has a list of orders that must be done **in the given order**.
- An order has two numbers `c` and `r`. First `c` rupees are taken from the box, which must hold at least `c`. Then the dish is sold and `r` rupees are put in.
- Only one order is done at a time. After any order you may continue with **any** counter, as often as you like, but never skip ahead inside one counter's list.

Write `minCash(queues)` (in Python and C: `min_cash`), where `queues[i]` is the list of `(c, r)` orders of counter `i`, and return that amount.
