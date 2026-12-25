A post office scale cuts one kilogram into `b` equal parts. It can cut each part into `b` equal parts again, and so on. With `n` levels of cutting, it can show every weight of the form `m / b^n`, where `m` is a whole number and `b^n` means `b` multiplied by itself `n` times. With `0` levels it shows only whole kilograms.

A parcel weighs exactly `p/q` kilograms.

**Find the smallest number of levels that lets the scale show this weight exactly. If no number of levels is enough, the answer is `-1`.**

Write the function `levelsNeeded(p, q, b)` (in Python and C: `levels_needed`). There are `t` parcels.
