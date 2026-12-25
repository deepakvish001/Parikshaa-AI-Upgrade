A cricket academy has `n` practice balls numbered `1` to `n`. It also has coaches numbered `m` to `n`. Coach `d` writes the number `d` with chalk on every ball whose number is a multiple of `d` (balls `d`, `2d`, `3d`, and so on, up to `n`).

So ball `k` gets every **divisor** of `k` that is at least `m`. A divisor of `k` is a number that divides `k` with no remainder.

**Find the sum of all the numbers written on all the balls, as the remainder after dividing by `1000000007`.**

Write the function `markTotal(n, m)` (in Python and C: `mark_total`) that returns this remainder.
