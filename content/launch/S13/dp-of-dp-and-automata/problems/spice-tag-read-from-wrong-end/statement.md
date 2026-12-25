Every sack in a spice store has a tag with exactly `L` digits in base `B`. The digits are `0` to `B - 1`, the first digit has the highest place value, and a tag may start with zeros. So a tag stands for a number `x` from `0` to `B^L - 1`.

For each tag the clerk works out the **check number** `y = k · x + c`, and writes it with exactly `L` digits in base `B`, with zeros in front if needed. If `y` needs more than `L` digits, there is no check number for this tag.

A new helper reads the tag from the wrong end, so he sees its digits in reverse order. The tag is **risky** if it has a check number, and the reversed tag and the check number have different digits at **at most `t`** of the `L` places.

**Count the risky tags**, modulo `1000000007`.

Write the function `riskyTags(B, L, k, c, t)` (in Python and C: `risky_tags`) that returns this number.
