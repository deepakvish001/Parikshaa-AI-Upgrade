There are balls numbered `1` to `n` and coaches numbered `m` to `n`. Coach `d` writes the number `d` on every ball whose number is a multiple of `d` (balls `d`, `2d`, `3d`, and so on, up to `n`). **Find the sum of all the numbers written on all the balls, modulo `1000000007`.**

So ball `k` gets every **divisor** of `k` that is at least `m`. A divisor of `k` is a number that divides `k` with no remainder.

Write the function `markTotal(n, m)` (in Python and C: `mark_total`) that returns this remainder.
