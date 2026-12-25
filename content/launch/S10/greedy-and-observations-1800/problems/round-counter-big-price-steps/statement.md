A vegetable seller has a round counter with `n` baskets in a circle. Basket `i` has the price `p[i]`. He may place the baskets around the counter in any order.

Walking clockwise, look at every pair of neighbouring baskets, **including the pair of the last and the first**. The step is a **jump** if the next price is at least `D` more than the current one.

**Arrange the baskets to get the most jumps. Print the number of jumps and one order of the prices that gets it.**

Write the function `bigSteps(D, p)` (in Python and C: `big_steps`) that returns the number and the order.
