A recovery agency has `n` court cases. To file case `i` it must pay a fee of `f[i]` rupees **from the money in hand**. When that case closes, it receives `g[i]` rupees, which may be more or less than the fee. Cases are run one at a time: the next fee is paid only after the earlier case has closed.

The agency starts with `S` rupees of its own and takes no loan. It wants to run **exactly `k`** of the cases, in any order it likes.

**Find the smallest `S` for which this is possible.** The money left at the end does not matter.

Write the function `smallestStart(k, f, g)` (in Python and C: `smallest_start`).
