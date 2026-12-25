A vegetable seller owns `n` stone weights. They weigh `s`, `s+1`, `s+2`, ..., `s+n-1` kilos, one of each.

After closing the shop he must keep **every** stone on one of the two pans of his big balance, the left pan `L` or the right pan `R`. A large difference between the pans bends the beam.

**Put the stones so that the difference between the two pan totals is as small as possible.** Print that difference, and then a string of `n` letters: letter `i` is the pan of the stone that weighs `s+i-1`. Any string that reaches the smallest difference is accepted.

Write the function `splitStones(n, s)` (in Python and C: `split_stones`).
