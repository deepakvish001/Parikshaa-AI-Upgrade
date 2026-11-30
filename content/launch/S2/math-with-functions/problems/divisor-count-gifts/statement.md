Ramesh runs a sweet shop near the bus stand in Indore. Before Diwali, every order is a pile of `n` laddoos, and Ramesh packs it into gift boxes. Every box of an order must hold **the same number** of laddoos, and **no laddoo may be left over**.

A box size `s` works when `n` laddoos fill boxes of `s` exactly. So a size works when `s` **divides** `n`. Size 1 always works (one laddoo per box), and size `n` always works (one big box).

**For each order, print how many box sizes work.**

Write a function `countDivisors(n)` that returns the number of divisors of `n`. `n` can be as big as 10^10, so trying every size from 1 to `n` is too slow. Find the divisors in pairs.

For `n = 1` the answer is 1.
