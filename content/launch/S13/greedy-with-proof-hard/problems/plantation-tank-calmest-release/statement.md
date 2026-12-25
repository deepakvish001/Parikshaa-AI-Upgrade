An areca plantation near Shivamogga has a tank at the top of the hill. The tank is empty at first. There are `n` days.

- During day `i`, a stream brings `a_i` units of water. By day the water may stand higher than the tank's mark.
- In the evening, the gardener releases `x_i` units into the channels. `x_i` is a whole number, `0` or more, and at most what is there.
- After the release, **at most `C` units** may stay in the tank for the night.
- After the release of day `n`, the tank must be **empty**.

Water that rushes washes the soil away: a release of `x` units does `x · x` units of damage.

**Find the smallest possible total damage**, that is, the smallest value of `x_1² + x_2² + ... + x_n²`.

Write the function `leastDamage(n, C, a)` (in Python and C: `least_damage`) that returns this number.
