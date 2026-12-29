You get some orders, each a number of laddoos `n`. A box size `s` works when `s` **divides** `n`, so the laddoos fill boxes of `s` with **none left over**. **For each order, print how many box sizes work.** Size 1 and size `n` always work.

Write a function `countDivisors(n)` that returns the number of divisors of `n`. `n` can be as big as 10^10, so trying every size from 1 to `n` is too slow. Find the divisors in pairs.

For `n = 1` the answer is 1.
