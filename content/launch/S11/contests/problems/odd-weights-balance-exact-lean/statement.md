A jeweller at the fair owns `n` brass weights of `1, 3, 5, ..., 2n − 1` grams, one of each. For a show he must put **every** weight on his balance, each on the left pan or on the right pan.

He wants the left pan to be heavier than the right pan by exactly `d` grams. A negative `d` means the right pan is the heavier one.

**Choose a pan for every weight, or say that it cannot be done.**

Write the function `splitWeights(n, d)` (in Python and C: `split_weights`). It returns a string of length `n` whose character number `i` (from 1) is `L` if the weight of `2i − 1` grams goes left and `R` if it goes right. If no choice works, it returns the string `-1`. You have `t` independent cases.
