**Find positive whole numbers `p` and `q` whose ratio gives the printed value, with `q` as small as possible.** If several `p` work with that `q`, take the smallest `p`.

- A gear ratio `p / q` is **rounded to exactly `d` digits after the point**, and a half is rounded up.
- So a printed value `v` means `v - 0.5 * 10^-d ≤ p / q < v + 0.5 * 10^-d`.
- `p` and `q` may be however large.
- The value is given as two whole numbers: `x`, the printed value without its point, and `d`. For example the printed value `3.14` is `x = 314`, `d = 2`.

Write the function `smallestGear(x, d)` (in Python and C: `smallest_gear`) that returns `p` and `q`.
