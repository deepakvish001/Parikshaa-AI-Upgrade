A lottery drum holds `n` tickets, and ticket `i` has the number `a_i`. The organiser draws `k` different tickets; every set of `k` tickets is equally likely.

Then he strikes out **one** ticket with the smallest number and **one** ticket with the largest number among the drawn ones. The prize is the largest number minus the smallest number of the `k - 2` tickets that are left.

**Find the expected prize**, modulo `998244353`. The answer is a fraction `P/Q`; print `P · Q^(-1) mod 998244353`.

Write the function `expectedPrize(k, a)` (in Python and C: `expected_prize`) that returns this value.
