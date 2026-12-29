**Add up the fence lengths of every different rectangle of area exactly `n` whose sides are whole numbers.**

- A rectangle `a × b` needs a fence of length `2 × (a + b)` metres.
- `3 × 4` and `4 × 3` are the same field turned around, so count it once.
- A number `d` is a **divisor** of `n` if `n` divided by `d` leaves no remainder. So each side is a divisor of `n`.

Write the function `totalFence(n)` (in Python and C: `total_fence`) that returns the total.
