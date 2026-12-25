`n` members sit in one row in Parliament. Each holds a placard that shows green (`G`) or white (`W`).

In one step, the whip picks **two neighbours whose placards show the same colour**, and both of them turn their placards to the other colour. So `GG` can become `WW`, and `WW` can become `GG`. Nothing else can be done.

The row shows the colours `now`. The whip wants it to show the colours `want`. **Find the smallest number of steps that changes `now` into `want`, or say that it cannot be done.**

Write the function `minSteps(n, now, want)` (in Python and C: `min_steps`) that returns this number, or `-1`.
