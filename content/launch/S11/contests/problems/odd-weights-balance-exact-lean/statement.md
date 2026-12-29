There are `n` brass weights of `1, 3, 5, ..., 2n − 1` grams, one of each. **Every** weight must go on the left pan or the right pan of a balance.

The left pan must be heavier than the right pan by exactly `d` grams. A negative `d` means the right pan is the heavier one.

**Choose a pan for every weight, or say that it cannot be done.**

Write the function `splitWeights(n, d)` (in Python and C: `split_weights`). It returns a string of length `n` whose character number `i` (from 1) is `L` if the weight of `2i − 1` grams goes left and `R` if it goes right. If no choice works, it returns the string `-1`. You have `t` independent cases.
