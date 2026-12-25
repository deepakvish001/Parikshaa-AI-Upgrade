The water tank of Devgaon is fed by `n` springs, numbered `1` to `n`. **Exactly one** of them is dirty, and nobody knows which one.

The lab offers `m` tests. A test mixes water from a fixed group of springs and says **yes** if the dirty spring is in that group, and **no** if it is not. A yes costs `a` rupees (the lab checks it a second time) and a no costs `b` rupees. The two prices are different from test to test.

You run tests one at a time. You may choose the next test after you hear the earlier answers. Any test may be run at any step.

**Find the smallest amount of money that is always enough to name the dirty spring**, whichever spring it is. In other words, choose the plan whose most expensive case is as cheap as possible. If no plan can name the spring in every case, print `-1`.

Write the function `cheapestSearch(n, tests)` (in Python and C: `cheapest_search`). Each test is given by `a`, `b` and a bit mask whose bit `i - 1` is set if spring `i` is in its group.
