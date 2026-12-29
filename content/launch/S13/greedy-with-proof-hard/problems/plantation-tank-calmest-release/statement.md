**Release water from a tank over `n` days with the smallest possible total damage, `x_1² + x_2² + ... + x_n²`.** The tank is empty at first.

- During day `i`, `a_i` units come in. By day the water may stand above the tank's mark.
- In the evening you release `x_i` units: a whole number, `0` or more, at most what is there.
- After the release, **at most `C` units** may stay for the night.
- After the release of day `n`, the tank must be **empty**.

A release of `x` units does `x · x` units of damage.

Write `leastDamage(n, C, a)` (in Python and C: `least_damage`) that returns this number.
