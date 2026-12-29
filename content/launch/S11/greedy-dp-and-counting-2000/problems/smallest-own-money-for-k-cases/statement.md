There are `n` cases. To file case `i` you pay a fee of `f[i]` rupees **from the money in hand**. When it closes you receive `g[i]` rupees, which may be more or less than the fee. Cases are run one at a time.

You start with `S` rupees and take no loan. You want to run **exactly `k`** of the cases, in any order you like.

**Find the smallest `S` for which this is possible.** The money left at the end does not matter.

Write the function `smallestStart(k, f, g)` (in Python and C: `smallest_start`).
