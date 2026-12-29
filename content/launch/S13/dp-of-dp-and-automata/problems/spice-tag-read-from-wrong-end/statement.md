**Count the risky tags**, modulo `1000000007`.

- A tag has exactly `L` digits in base `B`. The digits are `0` to `B - 1`, the first digit has the highest place value, and a tag may start with zeros. So a tag is a number `x` from `0` to `B^L - 1`.
- Its **check number** is `y = k · x + c`, written with exactly `L` digits in base `B`, with zeros in front if needed. If `y` needs more than `L` digits, there is no check number.
- A tag is **risky** if it has a check number, and the reversed tag (digits of `x` in reverse order) and the check number have different digits at **at most `t`** of the `L` places.

Write the function `riskyTags(B, L, k, c, t)` (in Python and C: `risky_tags`) that returns this number.
