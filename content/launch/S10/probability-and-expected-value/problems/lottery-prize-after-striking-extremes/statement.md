Find the expected range of `k` random tickets after removing one smallest and one largest.

There are `n` tickets, and ticket `i` has the number `a_i`. `k` different tickets are drawn; every set of `k` is equally likely.

Then **one** ticket with the smallest number and **one** with the largest are struck out. The prize is the largest number minus the smallest number of the `k - 2` tickets left.

**Return the expected prize modulo `998244353`.** The answer is a fraction `P/Q`; print `P · Q^(-1) mod 998244353`.

Write the function `expectedPrize(k, a)` (in Python and C: `expected_prize`).
