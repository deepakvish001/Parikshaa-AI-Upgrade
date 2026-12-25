A row of `n` fountain jets plays at a mela, numbered `1` to `n` from left to right. Jet `i` glows with a **shade number** `a[i]`.

Every second, **all jets change at the same moment**: each jet `i` with `i > s` takes the bitwise XOR of its own shade and the shade that jet `i - s` had just before this second. The first `s` jets never change.

**Find the shade of every jet after exactly `t` seconds.**

Write the function `finalShades(n, s, t, a)` (in Python and C: `final_shades`) that returns the `n` shades from left to right.
