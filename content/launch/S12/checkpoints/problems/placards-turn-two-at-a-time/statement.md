**Find the smallest number of steps that changes the row `now` into the row `want`, or `-1` if it cannot be done.**

- There are `n` placards in a row. Each shows green (`G`) or white (`W`).
- In one step you pick **two neighbours that show the same colour**, and both turn to the other colour.
- So `GG` can become `WW`, and `WW` can become `GG`. Nothing else can be done.

Write the function `minSteps(n, now, want)` (in Python and C: `min_steps`) that returns this number, or `-1`.
