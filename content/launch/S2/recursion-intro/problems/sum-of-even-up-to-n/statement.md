You get `t` values of `n`. **For each one, print `2 + 4 + 6 + ...`, adding every even number from 2 up to `n`.** Each `n` is the last house number of a lane whose houses are numbered `1` to `n`, and only even houses light diyas, as many as the house number (house 2 lights 2, house 4 lights 4).

Write it as a recursive function `evenSum(n)` (in Python and C: `even_sum(n)`):

- if `n` is below 2, there is no even number, so the answer is `0`;
- if `n` is odd, it lights nothing, so the answer is the same as for `n − 1`;
- if `n` is even, the answer is `n + evenSum(n − 2)`.

If `n = 1`, the lane has no even house and the answer is `0`.
