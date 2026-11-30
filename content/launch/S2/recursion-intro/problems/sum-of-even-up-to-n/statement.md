In Anu's colony every lane has houses numbered `1` to `n`. On Diwali night, only the houses with **even numbers** light diyas, and each of them lights as many diyas as its house number: house 2 lights 2 diyas, house 4 lights 4 diyas, and so on.

You get `t` lanes. For each lane you get its last house number `n`. **How many diyas does that lane light? Print `2 + 4 + 6 + ...`, adding every even number from 2 up to `n`.**

Write it as a recursive function `evenSum(n)` (in Python and C: `even_sum(n)`):

- if `n` is below 2, there is no even number, so the answer is `0`;
- if `n` is odd, it lights nothing, so the answer is the same as for `n − 1`;
- if `n` is even, the answer is `n + evenSum(n − 2)`.

If `n = 1`, the lane has no even house and the answer is `0`.
