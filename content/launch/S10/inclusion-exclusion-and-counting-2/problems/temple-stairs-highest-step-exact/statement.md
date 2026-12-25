A temple has a long stairway. The ground is step `0`. Kavya stands on step `a`. Each minute she moves exactly one step, up or down, and she never goes below the ground. After exactly `n` minutes she must be on step `b`.

A bell hangs at step `h`. She wants to **reach step `h` at least once, and never climb higher than `h`**.

**Count her possible walks,** modulo `1000000007`. Two walks are different if in some minute the moves differ.

Write the function `countClimbs(n, a, b, h)` (in Python and C: `count_climbs`) that returns this count.
