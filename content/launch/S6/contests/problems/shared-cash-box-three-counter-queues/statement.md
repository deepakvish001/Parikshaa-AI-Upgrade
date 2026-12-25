At the college fest there are `k` food counters and **one cash box** that they all share.

Each counter has a list of orders that must be done **in the given order**. An order has two numbers `c` and `r`. First `c` rupees are taken from the box to buy the material. The box must hold at least `c` rupees for this. Then the dish is sold and `r` rupees are put into the box.

Only one order is done at a time. After any order, you may continue with **any** counter: you may switch as often as you like, but you may never skip ahead inside one counter's list.

**Find the smallest amount of money that must be in the box at the start so that every order can be done.**

Write the function `minCash(queues)` (in Python and C: `min_cash`), where `queues[i]` is the list of `(c, r)` orders of counter `i`, and return that amount.
