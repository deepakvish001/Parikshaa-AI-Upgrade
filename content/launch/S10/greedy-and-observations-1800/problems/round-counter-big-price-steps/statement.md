Arrange prices in a circle so that as many steps as possible rise by at least `D`.

There are `n` baskets; basket `i` has the price `p[i]`. They may be placed around a round counter in any order.

Going clockwise, look at every pair of neighbouring baskets, **including the pair of the last and the first**. The step is a **jump** if the next price is at least `D` more than the current one.

**Print the largest number of jumps and one order of the prices that gets it.**

Write the function `bigSteps(D, p)` (in Python and C: `big_steps`) that returns the number and the order.
